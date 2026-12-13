package celscript

import (
	"fmt"
	"hash/fnv"
	"math"
	"reflect"

	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/common/types/traits"
	"github.com/benbjohnson/immutable"
)

// Scripts change lists and maps by building new values, never in place. Copying a whole cel-go
// list or map for every `xs += [v]` or `m[k] = v` in a loop would make building one quadratic,
// so loop state holds persistent structures instead: a 32-way vector trie and a hash array
// mapped trie, where an append or a set shares all but O(log n) of the previous value.

var (
	_ traits.Lister = (*plist)(nil)
	_ traits.Mapper = (*pmap)(nil)
)

// plist is a persistent CEL list.
type plist struct{ l *immutable.List[ref.Val] }

func (p *plist) base() traits.Lister {
	out := make([]ref.Val, 0, p.l.Len())
	for it := p.l.Iterator(); !it.Done(); {
		_, v := it.Next()
		out = append(out, v)
	}
	return types.NewRefValList(types.DefaultTypeAdapter, out)
}

func (p *plist) ConvertToNative(t reflect.Type) (any, error) { return p.base().ConvertToNative(t) }

func (p *plist) ConvertToType(t ref.Type) ref.Val {
	if t == types.ListType {
		return p
	}
	return p.base().ConvertToType(t)
}

func (p *plist) Equal(other ref.Val) ref.Val { return p.base().Equal(other) }
func (p *plist) Type() ref.Type              { return types.ListType }
func (p *plist) Value() any                  { return p }
func (p *plist) Size() ref.Val               { return types.Int(p.l.Len()) }
func (p *plist) Iterator() traits.Iterator   { return p.base().Iterator() }

// Add appends another list's elements.
func (p *plist) Add(other ref.Val) ref.Val {
	o, ok := other.(traits.Lister)
	if !ok {
		return types.MaybeNoSuchOverloadErr(other)
	}
	l := p.l
	for it := o.Iterator(); it.HasNext() == types.True; {
		l = l.Append(it.Next())
	}
	return &plist{l}
}

func (p *plist) Contains(value ref.Val) ref.Val {
	for it := p.l.Iterator(); !it.Done(); {
		if _, v := it.Next(); v.Equal(value) == types.True {
			return types.True
		}
	}
	return types.False
}

func (p *plist) Get(index ref.Val) ref.Val {
	i, err := listIndex(index, p.l.Len())
	if err != nil {
		return err
	}
	return p.l.Get(i)
}

// listIndex reads a CEL index into a list of the given size. Like cel-go, an unsigned or double
// index is accepted when it converts to an int64 without loss.
func listIndex(index ref.Val, size int) (int, ref.Val) {
	var i int64
	switch v := index.(type) {
	case types.Int:
		i = int64(v)
	case types.Uint:
		if uint64(v) > math.MaxInt64 {
			return 0, types.NewErr("index '%d' out of range in list size '%d'", uint64(v), size)
		}
		i = int64(v)
	case types.Double:
		f := float64(v)
		if f != math.Trunc(f) || f < -(1<<63) || f >= 1<<63 {
			return 0, types.NewErr("unsupported index value %v in list", f)
		}
		i = int64(f)
	default:
		return 0, types.MaybeNoSuchOverloadErr(index)
	}
	if i < 0 || i >= int64(size) {
		return 0, types.NewErr("index '%d' out of range in list size '%d'", i, size)
	}
	return int(i), nil
}

// pmap is a persistent CEL map.
type pmap struct {
	m *immutable.Map[ref.Val, ref.Val]
}

func emptyMap() *pmap { return &pmap{immutable.NewMap[ref.Val, ref.Val](keyHasher{})} }

func (p *pmap) base() traits.Mapper {
	out := make(map[ref.Val]ref.Val, p.m.Len())
	for it := p.m.Iterator(); !it.Done(); {
		k, v, _ := it.Next()
		out[k] = v
	}
	return types.NewRefValMap(types.DefaultTypeAdapter, out)
}

func (p *pmap) ConvertToNative(t reflect.Type) (any, error) { return p.base().ConvertToNative(t) }

func (p *pmap) ConvertToType(t ref.Type) ref.Val {
	if t == types.MapType {
		return p
	}
	return p.base().ConvertToType(t)
}

func (p *pmap) Equal(other ref.Val) ref.Val { return p.base().Equal(other) }
func (p *pmap) Type() ref.Type              { return types.MapType }
func (p *pmap) Value() any                  { return p }
func (p *pmap) Size() ref.Val               { return types.Int(p.m.Len()) }
func (p *pmap) Iterator() traits.Iterator   { return p.base().Iterator() }

func (p *pmap) Find(key ref.Val) (ref.Val, bool) { return p.m.Get(key) }

func (p *pmap) Contains(key ref.Val) ref.Val {
	_, ok := p.m.Get(key)
	return types.Bool(ok)
}

func (p *pmap) Get(key ref.Val) ref.Val {
	if v, ok := p.m.Get(key); ok {
		return v
	}
	return types.NewErr("no such key: %v", key.Value())
}

// keyHasher hashes CEL map keys so that numerically equal int, uint and double keys collide, as
// CEL's heterogeneous equality treats them as the same key.
type keyHasher struct{}

func (keyHasher) Hash(key ref.Val) uint32 {
	h := fnv.New32a()
	switch k := key.(type) {
	case types.Int:
		_, _ = fmt.Fprintf(h, "n%d", int64(k))
	case types.Uint:
		_, _ = fmt.Fprintf(h, "n%d", uint64(k))
	case types.Double:
		f := float64(k)
		switch {
		case f == math.Trunc(f) && f >= -(1<<63) && f < 1<<63:
			_, _ = fmt.Fprintf(h, "n%d", int64(f))
		case f == math.Trunc(f) && f >= 0 && f < 1<<64:
			_, _ = fmt.Fprintf(h, "n%d", uint64(f))
		default:
			_, _ = fmt.Fprintf(h, "f%v", f)
		}
	default:
		_, _ = fmt.Fprintf(h, "%s:%v", key.Type().TypeName(), key.Value())
	}
	return h.Sum32()
}

func (keyHasher) Equal(a, b ref.Val) bool { return a.Equal(b) == types.True }

// own returns a list or map as its persistent form, converting it the first time; other values
// are returned as they are.
func own(v ref.Val) ref.Val {
	switch t := v.(type) {
	case *plist, *pmap:
		return v
	case traits.Lister:
		b := immutable.NewListBuilder[ref.Val]()
		for it := t.Iterator(); it.HasNext() == types.True; {
			b.Append(it.Next())
		}
		return &plist{b.List()}
	case traits.Mapper:
		b := immutable.NewMapBuilder[ref.Val, ref.Val](keyHasher{})
		for it := t.Iterator(); it.HasNext() == types.True; {
			k := it.Next()
			b.Set(k, t.Get(k))
		}
		return &pmap{b.Map()}
	default:
		return v
	}
}

// getPath returns the value at path, reading a missing key, an index out of range or a null on
// the way as null, as nil-safe evaluation reads `target[key]`.
func getPath(target ref.Val, path []ref.Val) ref.Val {
	for _, key := range path {
		if types.IsUnknownOrError(target) || target == types.NullValue {
			return target
		}
		switch t := target.(type) {
		case traits.Mapper:
			found, ok := t.Find(key)
			if !ok {
				return types.NullValue
			}
			target = found
		case traits.Lister:
			i, err := listIndex(key, int(t.Size().(types.Int)))
			if err != nil {
				return types.NullValue
			}
			target = t.Get(types.Int(i))
		default:
			return types.NewErr("cannot index a %s, only a map or list", target.Type().TypeName())
		}
	}
	return target
}

// setPath returns target with the value at path replaced. A missing map entry on the way is
// created as an empty map.
func setPath(target ref.Val, path []ref.Val, value ref.Val) ref.Val {
	if len(path) == 0 {
		return value
	}
	if types.IsError(target) {
		return target
	}
	key, rest := path[0], path[1:]
	switch t := own(target).(type) {
	case *pmap:
		child, found := t.m.Get(key)
		if !found {
			child = emptyMap()
		}
		updated := setPath(child, rest, value)
		if types.IsError(updated) {
			return updated
		}
		return &pmap{t.m.Set(key, updated)}
	case *plist:
		i, err := listIndex(key, t.l.Len())
		if err != nil {
			return err
		}
		updated := setPath(t.l.Get(i), rest, value)
		if types.IsError(updated) {
			return updated
		}
		return &plist{t.l.Set(i, updated)}
	default:
		return types.NewErr("cannot set %v of a %s, only of a map or list", key.Value(), target.Type().TypeName())
	}
}

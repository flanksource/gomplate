package celscript

// Expr is a leaf CEL expression copied verbatim from the script; Offset is the rune offset of
// its first character in the script.
type Expr struct {
	Src    string
	Offset int
}

// Stmt is one statement of a script.
type Stmt interface{ offset() int }

type (
	// Let declares a new variable: `let name = value`.
	Let struct {
		Name  string
		Value Expr
		At    int
	}
	// Assign rebinds a declared variable: `name = value`, or `name op= value` when Op is set.
	Assign struct {
		Name  string
		Op    string
		OpAt  int
		Value Expr
		At    int
	}
	// PathAssign sets a value nested in a map or list variable through `.field` and `[key]`
	// steps: `name.a[key].b = value` (or op=).
	PathAssign struct {
		Name  string
		Path  []PathStep
		Op    string
		OpAt  int
		Value Expr
		At    int
	}
	// If runs Then when Cond holds, otherwise Else. `else if` is an Else holding one If.
	If struct {
		Cond Expr
		Then []Stmt
		Else []Stmt
		At   int
	}
	// For iterates Range: with one variable (Value empty) over list elements or sorted map keys,
	// with two over index/value or sorted key/value pairs.
	For struct {
		Key, Value string
		Range      Expr
		Body       []Stmt
		At         int
	}
	Break    struct{ At int }
	Continue struct{ At int }
	// Return ends the script with Value.
	Return struct {
		Value Expr
		At    int
	}
	// ExprStmt is a bare expression; only valid as the script's (or a tail branch's) last statement.
	ExprStmt struct {
		Value Expr
		At    int
	}
)

func (s *Let) offset() int        { return s.At }
func (s *Assign) offset() int     { return s.At }
func (s *PathAssign) offset() int { return s.At }
func (s *If) offset() int         { return s.At }
func (s *For) offset() int        { return s.At }
func (s *Break) offset() int      { return s.At }
func (s *Continue) offset() int   { return s.At }
func (s *Return) offset() int     { return s.At }
func (s *ExprStmt) offset() int   { return s.At }

// PathStep is one step of an assignment path: a field name, or a Key expression in brackets.
type PathStep struct {
	Field string
	Key   *Expr
}

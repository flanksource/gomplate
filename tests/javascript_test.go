package tests

import (
	"testing"

	"github.com/flanksource/gomplate/v4"
	"github.com/stretchr/testify/assert"
)

func TestJavascript(t *testing.T) {
	tests := []struct {
		env map[string]interface{}
		js  string
		out string
	}{

		{map[string]interface{}{"x": 5, "y": 3}, "x + y", "8"},
		{map[string]interface{}{"str": "Hello, World!"}, "str", "Hello, World!"},
		{map[string]interface{}{"numbers": []int{1, 2, 3, 4, 5}}, "_.reduce(numbers, function(memo, num){ return memo + num; }, 0)", "15"},
		{map[string]interface{}{"numbers": []int{4, 2, 55}}, `_.max(numbers)`, "55"},
		{map[string]interface{}{"arr": []int{1, 2, 1, 4, 1, 2}}, "_.uniq(arr)", "1,2,4"},
		{map[string]interface{}{"numbers": []int{4, 2, 55}}, `_.max(numbers)`, "55"},
		{map[string]interface{}{"arr": []int{1, 2, 1, 4, 1, 2}}, "_.uniq(arr)", "1,2,4"},
		{map[string]interface{}{"x": "1Ki"}, "fromSI(x)", "1024"},
		{map[string]interface{}{"x": "2m"}, "fromMillicores(x)", "2"},
		{map[string]any{"name": "mission"}, "name", "mission"},
		{map[string]interface{}{"msg": map[string]any{"healthStatus": map[string]string{"status": "HEALTHY"}}}, "k8s.conditions.isReady(msg)", "true"},
		{structEnv, `results.name + " " + results.Address.city_name`, "Aditya Kathmandu"},
	}

	for _, tc := range tests {
		t.Run(tc.js, func(t *testing.T) {
			out, err := gomplate.RunTemplate(tc.env, gomplate.Template{
				Javascript: tc.js,
			})
			assert.ErrorIs(t, err, nil)
			assert.Equal(t, tc.out, out)
		})
	}
}

func TestStructTemplaterJavascript(t *testing.T) {
	doc := struct {
		Body   string
		Values map[string]any
	}{
		Body:   "$js: name.toUpperCase() + '-' + (x + y)",
		Values: map[string]any{"sum": "$js: x + y"},
	}
	err := gomplate.StructTemplater{Values: map[string]any{"name": "acme", "x": 5, "y": 3}}.Walk(&doc)
	assert.NoError(t, err)
	assert.Equal(t, "ACME-8", doc.Body)
	assert.Equal(t, map[string]any{"sum": "8"}, doc.Values)
}

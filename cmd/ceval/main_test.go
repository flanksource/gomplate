package main

import (
	"bytes"
	"errors"
	"os"
	"path/filepath"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestLoadEnvironmentYAML(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "env.yaml")
	require.NoError(t, os.WriteFile(path, []byte("labels:\n  a/b/c: gg\n"), 0o644))

	env, err := loadEnvironment(path)
	require.NoError(t, err)

	labels, ok := env["labels"].(map[string]any)
	require.True(t, ok)
	assert.Equal(t, "gg", labels["a/b/c"])
}

func TestRunScript(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "env.yaml")
	require.NoError(t, os.WriteFile(path, []byte("counts: [3, 5, 7]\n"), 0o644))
	script := "let t = 0\nfor c in counts { if c > 5 { break }; t += c }\nt"

	var stdout, stderr bytes.Buffer
	assert.Equal(t, 0, run([]string{"-f", path, "-e", script}, &stdout, &stderr), stderr.String())
	assert.Equal(t, "8\n", stdout.String())

	stdout.Reset()
	assert.Equal(t, 0, run([]string{"-f", path, "-explain", "-e", "let t = counts; t"}, &stdout, &stderr), stderr.String())
	assert.Equal(t, "__cs_script__(__cs_block__([__cs_set__(\"t\", (counts)), __cs_return__((t))]))\n", stdout.String())
}

type failingWriter struct{}

func (failingWriter) Write([]byte) (int, error) { return 0, errors.New("closed pipe") }

func TestExplainReportsWriteFailure(t *testing.T) {
	path := filepath.Join(t.TempDir(), "env.yaml")
	require.NoError(t, os.WriteFile(path, []byte("a: 1\n"), 0o644))

	var stderr bytes.Buffer
	assert.Equal(t, 1, run([]string{"-f", path, "-explain", "-e", "let t = 1; t"}, failingWriter{}, &stderr))
	assert.Contains(t, stderr.String(), "closed pipe")
}

func TestRun(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "env.yaml")
	require.NoError(t, os.WriteFile(path, []byte("labels:\n  a/b/c: gg\n"), 0o644))

	var stdout bytes.Buffer
	var stderr bytes.Buffer
	code := run([]string{"-f", path, "-e", "labels['a/b/c']"}, &stdout, &stderr)

	assert.Equal(t, 0, code)
	assert.Equal(t, "gg\n", stdout.String())
	assert.Equal(t, "", stderr.String())
}

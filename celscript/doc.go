// Package celscript implements CEL Script: statements (let, assignment, if/else, for, break,
// continue, return) whose leaf expressions are plain CEL.
//
// Transpile lowers a script to one CEL expression of statement markers around its leaf
// expressions. Library declares the markers and installs a cel-go decorator that replaces them,
// when a program is built, with native statement nodes: variables in a slot array, Go loops and
// Go control flow. Only the leaf expressions run in cel-go. A script that is a single expression
// is returned unchanged. The language is described in docs/content/cel-script.md.
package celscript

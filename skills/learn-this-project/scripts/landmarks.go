// Command landmarks lists conventional repository paths without reading files.
package main

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"sort"
)

const limit = 40

var names = nameSet("AGENTS.md", "README.md", "CONTRIBUTING.md", "go.mod", "go.work",
	"package.json", "Cargo.toml", "pyproject.toml", "Makefile", "Taskfile.yml",
	"Taskfile.yaml", "Dockerfile", "compose.yaml", "main.go", "main.py",
	"pom.xml", "build.gradle", "Gemfile", "SKILL.md")
var skip = nameSet("vendor", "node_modules", "build", "dist", "target", "venv")

func nameSet(names ...string) map[string]bool {
	set := make(map[string]bool, len(names))
	for _, name := range names {
		set[name] = true
	}
	return set
}

func collect(root string) ([]string, error) {
	entries, err := os.ReadDir(root)
	if err != nil {
		return nil, err
	}
	roots, children := []string{}, []string{}
	for _, entry := range entries {
		name := entry.Name()
		if entry.Type().IsRegular() && names[name] {
			roots = append(roots, name)
		}
		if !entry.IsDir() {
			continue
		}
		if name == ".github" {
			info, err := os.Lstat(filepath.Join(root, name, "workflows"))
			if err == nil && info.IsDir() {
				children = append(children, ".github/workflows/")
			}
			continue
		}
		if name[0] == '.' || skip[name] {
			continue
		}
		nested, err := os.ReadDir(filepath.Join(root, name))
		if err != nil {
			return nil, err
		}
		for _, child := range nested {
			if child.Type().IsRegular() && names[child.Name()] {
				children = append(children, name+"/"+child.Name())
			}
		}
	}
	sort.Strings(children)
	return append(roots, children...), nil
}

func main() {
	if len(os.Args) == 2 && (os.Args[1] == "-h" || os.Args[1] == "--help") {
		fmt.Println("usage: landmarks ROOT")
		return
	}
	if len(os.Args) != 2 {
		fmt.Fprintln(os.Stderr, "usage: landmarks ROOT")
		os.Exit(2)
	}
	paths, err := collect(os.Args[1])
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(2)
	}
	result := struct {
		Paths     []string `json:"paths"`
		Truncated bool     `json:"truncated"`
	}{paths[:min(limit, len(paths))], len(paths) > limit}
	if err := json.NewEncoder(os.Stdout).Encode(result); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

// Command audit inventories baseline artifacts without invoking project tools.
package main

import (
	"encoding/json"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"unicode/utf8"
)

const maxFile = 512 * 1024

var files = []string{
	"README.md", "AGENTS.md", "AGENTS-review.md", "REVIEW.md", "review.md",
	".github/REVIEW.md", ".github/review.md", ".github/dependabot.yml",
	".github/dependabot.yaml", "Makefile", "makefile", "GNUmakefile",
	"Taskfile.yml", "Taskfile.yaml", "Taskfile.dist.yml", "Taskfile.dist.yaml",
}
var targetNames = []string{"build", "check", "ci", "lint", "test", "tests", "verify"}
var ecosystem = regexp.MustCompile(`(?m)^ *(?:- *)?package-ecosystem: *["']?([a-zA-Z0-9_-]+)["']? *(?:#.*)?\r?$`)
var makeTarget = regexp.MustCompile(`(?m)^([a-zA-Z0-9_. -]+):([^=\r\n]|\r?$)`)

func taskNames(text string) []string {
	var names []string
	indent := -1
	inside := false
	for _, line := range strings.Split(text, "\n") {
		trimmed := strings.TrimSpace(line)
		if trimmed == "" || strings.HasPrefix(trimmed, "#") {
			continue
		}
		if line[0] != ' ' {
			key, _, _ := strings.Cut(line, "#")
			inside, indent = strings.TrimSpace(key) == "tasks:", -1
		} else if inside {
			depth := len(line) - len(strings.TrimLeft(line, " \t\r\v\f"))
			if indent == -1 {
				indent = depth
			}
			if depth == indent {
				key, _, _ := strings.Cut(line, ":")
				names = append(names, strings.TrimSpace(key))
			}
		}
	}
	return names
}

func targets(names []string) []string {
	found := []string{}
	for _, name := range targetNames {
		if slices.Contains(names, name) {
			found = append(found, name)
		}
	}
	return found
}

func exactEntry(dir, base string) bool {
	entries, err := os.ReadDir(dir)
	if err != nil {
		return false
	}
	for _, entry := range entries {
		if entry.Name() == base {
			return true
		}
	}
	return false
}

func inspect(root, name string) map[string]any {
	path := filepath.Join(root, name)
	parent := filepath.Dir(path)
	for _, item := range []string{parent, path} {
		info, err := os.Lstat(item)
		if os.IsNotExist(err) {
			return map[string]any{"state": "missing"}
		}
		if err != nil || info.Mode()&os.ModeSymlink != 0 {
			return map[string]any{"state": "unchecked"}
		}
	}
	if !exactEntry(parent, filepath.Base(path)) {
		return map[string]any{"state": "missing"}
	}
	info, err := os.Stat(path)
	if err != nil || !info.Mode().IsRegular() || info.Size() > maxFile {
		return map[string]any{"state": "unchecked"}
	}
	file, err := os.Open(path)
	if err != nil {
		return map[string]any{"state": "unchecked"}
	}
	defer file.Close()
	data, err := io.ReadAll(io.LimitReader(file, maxFile+1))
	if err != nil || len(data) > maxFile || !utf8.Valid(data) {
		return map[string]any{"state": "unchecked"}
	}
	text := string(data)
	if strings.TrimSpace(text) == "" {
		return map[string]any{"state": "empty"}
	}
	result := map[string]any{"state": "present"}
	switch {
	case strings.HasPrefix(name, ".github/dependabot."):
		found := []string{}
		for _, match := range ecosystem.FindAllStringSubmatch(text, -1) {
			found = append(found, match[1])
		}
		slices.Sort(found)
		result["ecosystems"] = slices.Compact(found)
	case strings.HasPrefix(name, "Taskfile"):
		result["targets"] = targets(taskNames(text))
	case strings.HasSuffix(strings.ToLower(name), "makefile"):
		var names []string
		for _, match := range makeTarget.FindAllStringSubmatch(text, -1) {
			names = append(names, strings.Fields(match[1])...)
		}
		result["targets"] = targets(names)
	}
	return result
}

func main() {
	if len(os.Args) == 2 && (os.Args[1] == "-h" || os.Args[1] == "--help") {
		fmt.Println("usage: audit ROOT")
		return
	}
	if len(os.Args) != 2 {
		fmt.Fprintln(os.Stderr, "usage: audit ROOT")
		os.Exit(2)
	}
	root, err := filepath.EvalSymlinks(os.Args[1])
	if err == nil {
		var info os.FileInfo
		info, err = os.Stat(root)
		if err == nil && !info.IsDir() {
			err = fmt.Errorf("supply an existing repository directory")
		}
	}
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(2)
	}
	report := make(map[string]any, len(files))
	for _, file := range files {
		report[file] = inspect(root, file)
	}
	if err := json.NewEncoder(os.Stdout).Encode(report); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

// Command local prepares an ignored workspace without changing Git's index.
package main

import (
	"bytes"
	"flag"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"slices"
	"strings"
	"syscall"
)

const ignoreRule = "/.local/"

func git(args ...string) (string, error) {
	cmd := exec.Command("git", args...)
	cmd.Stderr = os.Stderr
	result, err := cmd.Output()
	if err != nil {
		return "", fmt.Errorf("git %s: %w", strings.Join(args, " "), err)
	}
	return strings.TrimSuffix(string(result), "\n"), nil
}

func literalComponents(pattern string) []string {
	trimmed := strings.TrimRight(pattern, " ")
	backslashes := len(trimmed) - len(strings.TrimRight(trimmed, "\\"))
	if trimmed != pattern && backslashes%2 != 0 {
		trimmed += " "
	}
	var literal strings.Builder
	for i := 0; i < len(trimmed); i++ {
		if trimmed[i] == '\\' && i+1 < len(trimmed) {
			i++
		}
		literal.WriteByte(trimmed[i])
	}
	return strings.Split(strings.ToLower(literal.String()), "/")
}

func inspect(path string, directory bool) (os.FileInfo, error) {
	info, err := os.Lstat(path)
	if os.IsNotExist(err) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	if info.Mode()&os.ModeSymlink != 0 {
		return nil, fmt.Errorf("refusing symlink: %s", path)
	}
	if (directory && !info.IsDir()) || (!directory && !info.Mode().IsRegular()) {
		return nil, fmt.Errorf("unexpected path type: %s", path)
	}
	return info, nil
}

func reviewIndex(root string, ignoreExists bool) error {
	type indexGuard struct {
		args    []string
		message string
	}
	guards := []indexGuard{
		{[]string{"ls-files", "--", ":(top,icase).local"}, "tracked .local content needs review"},
		{[]string{"ls-files", "-u", "--", ".gitignore"}, "resolve .gitignore conflict first"},
	}
	if !ignoreExists {
		guards = append(guards,
			indexGuard{[]string{"ls-files", "--", ".gitignore"}, "refusing to restore a deleted .gitignore"},
			indexGuard{[]string{"diff", "--cached", "--no-renames", "--diff-filter=D", "--name-only", "--", ".gitignore"},
				"refusing to restore a deleted .gitignore"})
	}
	for _, guard := range guards {
		output, err := git(append([]string{"-C", root}, guard.args...)...)
		if err != nil {
			return err
		}
		if output != "" {
			return fmt.Errorf("%s", guard.message)
		}
	}
	return nil
}

func appendIgnore(path string, data []byte) error {
	eol := "\n"
	if bytes.Contains(data, []byte("\r\n")) {
		eol = "\r\n"
	}
	var prefix string
	if len(data) != 0 && data[len(data)-1] != '\n' {
		prefix = eol
	}
	file, err := os.OpenFile(path, os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o666)
	if err != nil {
		return err
	}
	_, err = file.WriteString(prefix + ignoreRule + eol)
	if closeErr := file.Close(); err == nil {
		err = closeErr
	}
	return err
}

func setup(apply bool) error {
	root, err := git("rev-parse", "--show-toplevel")
	if err != nil {
		return err
	}
	ignore := filepath.Join(root, ".gitignore")
	ignoreInfo, err := inspect(ignore, false)
	if err != nil {
		return err
	}
	dirs := []string{".local", ".local/learnings", ".local/brainstorming", ".local/scratch"}
	missing := make([]string, 0, len(dirs))
	for _, dir := range dirs {
		info, err := inspect(filepath.Join(root, dir), true)
		if err != nil {
			return err
		}
		if info == nil {
			missing = append(missing, dir)
		}
	}
	if err := reviewIndex(root, ignoreInfo != nil); err != nil {
		return err
	}
	var data []byte
	if ignoreInfo != nil {
		data, err = os.ReadFile(ignore)
		if err != nil {
			return err
		}
	}
	appendRule := true
	for _, line := range strings.Split(strings.TrimPrefix(string(data), "\ufeff"), "\n") {
		line = strings.TrimSuffix(line, "\r")
		if line == ignoreRule {
			appendRule = false
		}
		if strings.HasPrefix(line, "!") && slices.Contains(literalComponents(line[1:]), ".local") {
			return fmt.Errorf("conflicting .local exception in .gitignore")
		}
	}
	if appendRule && ignoreInfo != nil && ignoreInfo.Sys().(*syscall.Stat_t).Nlink > 1 {
		return fmt.Errorf("refusing to append through a hard link")
	}
	mode := "preview"
	if apply {
		mode = "apply"
	}
	fmt.Println(mode, root)
	if appendRule {
		fmt.Printf("append %s to .gitignore\n", ignoreRule)
	}
	for _, dir := range missing {
		fmt.Println("create", dir)
	}
	if !apply {
		return nil
	}
	if appendRule {
		if err := appendIgnore(ignore, data); err != nil {
			return err
		}
	}
	for _, dir := range dirs {
		probe := dir + "/"
		ignored, err := git("-C", root, "check-ignore", "--no-index", "--", probe)
		if err != nil || ignored != probe {
			return fmt.Errorf("ignore verification failed for %s", probe)
		}
	}
	for _, dir := range dirs {
		path := filepath.Join(root, dir)
		if err := os.Mkdir(path, 0o700); err != nil {
			if !os.IsExist(err) {
				return err
			}
			info, err := inspect(path, true)
			if err != nil {
				return err
			}
			if info == nil {
				return fmt.Errorf("workspace directory disappeared: %s", path)
			}
		}
	}
	fmt.Println("verified ignored local workspace")
	return nil
}

func main() {
	apply := flag.Bool("apply", false, "write the previewed changes")
	flag.Parse()
	if flag.NArg() != 0 {
		flag.Usage()
		os.Exit(2)
	}
	if err := setup(*apply); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

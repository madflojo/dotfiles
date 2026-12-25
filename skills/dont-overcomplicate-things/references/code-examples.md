# Simpler code in context

## Contents

- [Choose an error the caller can use](#choose-an-error-the-caller-can-use)
- [Decide who can retry](#decide-who-can-retry)
- [Keep the position the parser found](#keep-the-position-the-parser-found)
- [Check the batch before writing](#check-the-batch-before-writing)
- [Preserve the runtime default](#preserve-the-runtime-default)

These are excerpts. Each pair assumes the same caller and requirements.

## Choose an error the caller can use

An internal Go formatter has one caller. It only displays the error.

**Don’t** create a type just to hold the message.

```go
type emptyLabel struct{}

func (emptyLabel) Error() string { return "label is empty" }

func checkLabel(label string) error {
    if label == "" {
        return emptyLabel{}
    }
    return nil
}
```

**Do** return the message directly.

```go
func checkLabel(label string) error {
    if label == "" {
        return errors.New("label is empty")
    }
    return nil
}
```

**Why.** The caller needs only the text. Change the design when a caller
needs to distinguish failures. Go's JSON package uses a plain error for a
nil raw message receiver and a typed syntax error with a byte offset.

- **Identity.** Define a sentinel once, such as
  `var ErrIDInUse = errors.New("ID already used")`. Callers can use
  `errors.Is(err, ErrIDInUse)` even when the error is wrapped with `%w`.
- **Data.** An editor can use `errors.As(err, &syntaxErr)` with
  `var syntaxErr *json.SyntaxError` to find the offset without parsing text.

Preserve existing error identities, types and wrapping contracts. Check
which error wins when two inputs are invalid. Selecting a response format
should not silently change which error the caller receives.

## Decide who can retry

A remote write may have succeeded before the response timed out. The caller
owns the request ID, reconciliation policy and deadline.

**Don’t** quietly repeat a write with an unknown outcome.

```python
def submit(client, job):
    try:
        return client.submit(job)
    except TimeoutError:
        return client.submit(job)
```

**Do** propagate the timeout. The caller can then check the job by ID.

```python
def submit(client, job):
    return client.submit(job)
```

**Why.** A second submission could create a duplicate. If the wrapper has
no other responsibility, call the client directly. Retry locally when the
operation is safe to repeat, the failure could clear and the retry fits the
caller’s budget. Check for retries in other layers.

A scheduler can generate another ID after a confirmed collision before
insertion. With a caller-supplied ID, return the conflict. Silently choosing
a different ID would register a different task than the caller requested.

## Keep the position the parser found

A command can contain the text `EX` as both a value and an expiry option.

**Don’t** search tokens again after parsing.

```python
args = parse(tokens)
if args.relative_expiry is not None:
    rewrite_expiry(tokens, tokens.index("EX"))
```

**Do** record the option index when the parser recognizes it.

```python
args = parse(tokens)
if args.relative_expiry is not None:
    rewrite_expiry(tokens, args.expiry_index)
```

**Why.** Only the parser knows which occurrence is an option. Keep the
original token order until rewriting. Validate counts, ranges and missing
values during parsing. A public entry point accepting raw tokens must still
parse them. Test a value named `EX` before the real option.

## Check the batch before writing

Every requested item must be available or the entire reservation must fail.
Assume `items` is a list of unique IDs and the transaction rolls back on
exceptions.

**Don’t** release protection between checking and writing.

```python
with store.lock():
    check_available(items)
store.reserve_all(items)
```

**Do** check the whole batch and write under the same protection.

```python
with store.transaction() as tx:
    tx.lock_items(sorted(items))
    tx.check_available(items)
    tx.reserve_all(items)
```

**Why.** Checking first avoids unwinding earlier reservations when the last
item is unavailable. The locks must cover the decision through commit and
all competing writers must respect them. A transaction alone may not provide
that guarantee. If the store already offers an atomic conditional batch
write, use it. Test overlapping requests and a failed write.

## Preserve the runtime default

A Go test helper accepts an optional `input *os.File`. On a fresh
`exec.Cmd`, leaving `Stdin` nil connects the child to `os.DevNull`.

**Don’t** assume a nil pointer makes a nil interface.

```go
cmd.Stdin = input
```

**Do** leave the new command's default in place when no file was supplied.

```go
if input != nil {
    cmd.Stdin = input
}
```

**Why.** The unconditional assignment stores a typed nil in an interface.
The extra condition preserves the default. Check that the child reads
EOF with no supplied file and receives the expected bytes from a pipe.

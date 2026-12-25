# Simpler code in context

## Contents

- [Use the simplest idiom that meets the contract](#use-the-simplest-idiom-that-meets-the-contract)
- [Let the code with context decide](#let-the-code-with-context-decide)
- [Do the work once for both consumers](#do-the-work-once-for-both-consumers)
- [Order work to prevent avoidable recovery](#order-work-to-prevent-avoidable-recovery)
- [Check what shorter code actually does](#check-what-shorter-code-actually-does)

Each pair holds the caller and requirements constant. Use the decision
behind the example in your language and codebase.

## Use the simplest idiom that meets the contract

Start with the language’s ordinary way to do the job. Add a custom type
when it gives a caller information or behavior the standard form lacks.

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

**Do** use `errors.New` for a display-only message.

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

- **Identity.** If a caller needs to recognize an empty label, declare a
  sentinel once at package scope with
  `var ErrEmptyLabel = errors.New("label is empty")`. Return `ErrEmptyLabel`
  from the empty branch. Callers can use `errors.Is(err, ErrEmptyLabel)`
  through `%w` wrapping. Calling `errors.New` each time creates distinct
  values even when the messages match.
- **Data.** An editor can use `errors.As(err, &syntaxErr)` with
  `var syntaxErr *json.SyntaxError` to find the offset without parsing text.

Preserve existing error identities, types and wrapping contracts. Check
which error wins when two inputs are invalid. Selecting a response format
should not silently change which error the caller receives.

## Let the code with context decide

Put a decision where the code knows why the operation was requested, what
counts as success and what it can safely do next. That may be the caller
or the component performing the work.

A remote write may have succeeded before the response timed out. The caller
owns the request ID, reconciliation policy and deadline. The shared client
wrapper already counts timeouts.

**Don’t** quietly repeat a write with an unknown outcome.

```python
def submit(client, job):
    try:
        return client.submit(job)
    except TimeoutError:
        metrics.count_timeout()
        return client.submit(job)
```

**Do** count the timeout and propagate it. Let the caller check the job by ID.

```python
def submit(client, job):
    try:
        return client.submit(job)
    except TimeoutError:
        metrics.count_timeout()
        raise
```

**Why.** Recording a timeout is routine. Repeating the write could create a
duplicate. A timeout alone cannot tell you whether the server committed
the write. If no shared handling is needed, call the client directly.

Retry locally only when the operation is safe to repeat, the failure could
clear and the retry fits the caller’s deadline. Check for retries in other
layers first.

A scheduler can generate another ID after a confirmed collision before
insertion. With a caller-supplied ID, return the conflict. Silently choosing
a different ID would register a different task than the caller requested.

## Do the work once for both consumers

Trace the whole operation. When one step already discovers a fact another
step needs, pass it along if it will still be valid. This can remove a
second pass and keep two interpretations from drifting apart.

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

## Order work to prevent avoidable recovery

Check prerequisites before making changes that are expensive to undo.
Keep the decision valid until the change takes effect.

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
item is unavailable. Another writer could take the last item after the check.
Hold the locks through commit and require competing writers to respect them.
A transaction alone may not provide that guarantee. If the store already
offers an atomic conditional batch write, use it. Test overlapping requests
and a failed write.

## Check what shorter code actually does

Before deleting a branch, check how the language and library treat each
input. An explicit condition can be the clearest way to preserve a default.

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

---
name: bye-bye-legacy
description: Plan a staged migration, move callers, deprecate an interface or retire an old API, schema or data format. Skip compatible additions and unrelated cleanup.
license: Apache-2.0
---

# Bye bye, legacy

Name the old promise, replacement and owner. Find callers in source,
configuration, generated clients, jobs, saved data and supported external
versions. Check the compatibility policy. A quiet log or empty search
cannot account for offline clients.

## Choose the smallest safe transition

- For private code with all callers in one deployable unit, migrate them
  together. Delete the old path after checking users and tests. Avoid
  keeping a compatibility layer without a consumer.
- For independent releases, add support for the new format first. Test old
  writers with new readers and every supported mixed version. Upgrade
  readers before switching writers. Keep rollback readers compatible
  with the data new writers leave behind.

## Prove the cutover

Record who still depends on the old path, evidence of migration, the
retirement condition and who can stop the rollout. Test restart, partial
completion and rollback with representative fixtures. Reconcile counts
and content. Stop on unexplained drift. Follow required notices and
approvals. Planning never grants authority to deploy or delete data.

For example, when changing a timestamp from seconds to milliseconds, use
an explicit version or unit. A value of 1000 is valid in both formats.
Replay the same event through old, mixed and new paths and compare the
instant. If reverting the writer leaves unreadable events, preserve the
compatible reader or prove a recovery step before switching.

Retire temporary readers, flags and obsolete tests only after the agreed
window and evidence support removal. Keep regression coverage for the
surviving contract. Report unknown consumers and the last reversible step.

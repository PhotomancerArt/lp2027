---
origin: backfill
drafted-by: agent
drafted: 2026-12-28
source: lp2025@eb6804bae
source-paths:
  - lp-base/lpfs
  - lp-base/lp-tree-store
  - docs/adr/2026-10-16-c6-tree-store-cutover-migration.ai.md
  - docs/adr/2026-10-10-fs-push-boundary-and-deflated-writes.ai.md
promoted:
---

# Filesystem

The filesystem is how a [controller](../../domain/controller.md) stores what must outlast a restart.

It holds named files in directories, and can read, write, list, and remove them.

## Implementations

- in memory
- a directory on the host
- flash on a board

All of them pass the same tests, except where one says it cannot keep a promise.

## What a controller stores

- the [revision](../../domain/project/_project.md#revisions) it is running
- its own settings

## Rules

### Says what it promises

A filesystem says whether its files survive a restart, and whether a set of writes is committed as one.

The controller passes this on in its [hello](./link.md#hello).

### All or nothing

Where a filesystem commits a set of writes as one, a power loss leaves all of them or none.

### The old project stays until the new one runs

A new revision is committed only after the engine has loaded it.

A revision the controller refuses leaves the one before it whole.

### Empty is not unreadable

"There is nothing here" and "I could not read this" are different answers, and are never confused.

### Never erase what cannot be read

A controller that cannot read its storage keeps it untouched, says so, and runs from memory.

Only the user can choose to erase it.

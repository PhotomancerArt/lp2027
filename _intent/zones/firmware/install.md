---
origin: backfill
drafted-by: agent
drafted: 2026-12-28
source: lp2025@eb6804bae
source-paths:
  - lp-app/lpa-link
  - docs/adr/2026-10-28-install-identifies-the-board-first.ai.md
  - docs/adr/2026-10-06-ota-update-protocol.ai.md
promoted:
---

# Install

Installing puts LightPlayer's firmware on a [controller](../../domain/controller.md) that does not have it.

It uses the chip's built-in loader over USB, so it needs nothing from what is on the controller.

After installing, the controller restarts and says [hello](../portable/link.md#hello).

## Rules

### Ask before erasing

Installing erases everything on the controller.

Studio asks first, and says what will be lost.

### The chip picks the firmware

Studio asks the chip what it is before writing anything, and refuses firmware made for a different chip.

The chip can be detected. The [board](../../domain/board.md) cannot, so the user confirms it.

### Studio installs what it was built with

The firmware comes with Studio, so a fresh install always matches the Studio that did it.

### Checked after writing

Studio checks what it wrote, and an install that cannot be checked has failed.

### A failed install can be retried

The chip's loader is never overwritten, so a controller can always be installed again over USB.

## Update

Updating replaces the firmware on a controller that already runs LightPlayer, over any [link](../portable/link.md), and keeps what is stored.

Update is not built yet.

The first firmware installed should already be able to take an update, so no controller needs a cable twice.

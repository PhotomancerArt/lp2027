---
origin: backfill
drafted-by: agent
drafted: 2026-12-28
source: lp2025@eb6804bae
source-paths:
  - lp-core/lpc-wire
  - lp-core/lpc-firmware-release
  - docs/adr/2026-07-14-wire-hello-versioning.ai.md
  - docs/adr/2026-10-06-firmware-distribution.ai.md
promoted:
---

# Firmware version

Every firmware build says what it is in its [hello](../../../base/link.md#hello):

- a version, for people
- the commit it was built from
- a protocol number, for Studio

Studio knows the same three things about the firmware it was built with.

## Rules

### One number decides

The protocol number changes whenever Studio and firmware built apart could misunderstand each other.

If the controller's number equals Studio's, everything is available.

If not, Studio says so plainly and offers to [install](install.md), and does nothing else with that controller.

### No guessing

Studio never works out compatibility from an error message or by trying a request to see what happens.

### A version names exact bytes

Two builds of the same commit are not the same firmware.

What is installed is the build that was tested, not a rebuild of it.

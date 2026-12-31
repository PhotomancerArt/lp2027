---
origin: backfill
drafted-by: agent
drafted: 2026-12-28
source: lp2025@eb6804bae
source-paths:
  - lp-core/lpc-wire
  - lp-core/lp-engine
---

# Frame

A frame is one complete set of values for an [output device](../project/content/output.md)'s [control channels](../project/content/output.md#control-channel), at one moment.

The [engine](_engine.md) makes a frame for each output device many times a second, and the output device sends it to its ports.

## Watching frames

Studio can watch the frames a [controller](../controller/_controller.md) is sending, over a [link](../base/link.md).

This is how Studio shows what a controller is really doing, as opposed to a simulation of it.

## Rules

### What is watched is what was sent

A watched frame is the one that went to the lamps.

It is never rendered a second time for Studio.

### Watching never slows the lights

A controller sends watched frames only when asked, and drops them before it delays a frame to the lamps.

### Not the only "frame"

A link also has frames, which are its packets.

Those are always called link frames.

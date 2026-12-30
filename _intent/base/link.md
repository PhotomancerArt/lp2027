---
origin: backfill
drafted-by: agent
drafted: 2026-12-28
source: lp2025@eb6804bae
source-paths:
  - lp-base/lp-link
  - lp-core/lpc-wire/src/server/hello.rs
  - docs/adr/2026-09-27-lp-link-one-comms-layer.ai.md
  - docs/adr/2026-07-14-wire-hello-versioning.ai.md
promoted:
---

# Link

A link is one connection between [Studio](../studio/_studio.md) and a [controller](../controller/_controller.md).

A link carries whole messages, in order, and either end can tell when it has dropped.

## Transport

A transport is the way a link is carried: USB, Bluetooth, or a network.

The rest of the system does not depend on which transport a link uses.

USB is the first transport.

## Hello

The hello is what a controller says about itself:

- its [ID](ids.md#hardware-ids)
- its [board](../controller/controllers/firmware/board.md)
- its [firmware version](../controller/controllers/firmware/version.md)
- whether its [filesystem](../controller/shared/filesystem.md) keeps files across a restart
- the [project](../project/_project.md) and [revision](../project/_project.md#revisions) it is running, if any

Studio decides what to offer from the hello alone.

## Messages

Studio sends requests, and the controller answers each one or says why it cannot.

Every answer names the request it answers.

A controller can also send a stream, such as its [frames](../engine/frame.md).

## Rules

### Checked end to end

Each message is checked for damage by the link itself, whatever the transport promises.

A damaged or lost message is sent again, or the link is dropped. It is never delivered wrong.

### Nothing survives a drop

When a link drops, both ends forget everything about it.

Only what each end has stored remains.

### Told and asked

A controller sends its hello when a link comes up, and again whenever Studio asks.

Studio never assumes it was listening when the controller started.

### The hello stays readable

The hello never changes in a way an older Studio or controller would misread.

New facts are added at its end, and unknown ones are ignored.

Everything else on the link may change between firmware versions.

### Readable by a serial monitor

Text a controller prints while starting or failing passes through the link unchanged, so a plain serial monitor can still read it.

## Not yet

- Bluetooth and network transports
- A secure link, where the key match is the login
- [Updates](../controller/controllers/firmware/install.md#update) over the link

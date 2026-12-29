# Patching

Patching gives each [segment](./layout.md#segment) of a [fixture](./fixture.md) an [address](../output.md#address) on an [output device](../output.md).

It is named for a patch panel.

Segments are patched in the order of the layout's tree.

Each segment is mapped after the one before it, unless otherwise specified.

## Start

A start says where a [part](./layout.md#part)'s patching begins: where the previous part ended, or at a given address.

## Flow

A flow is a part's rule for patching the parts contained within it:

- **End to end:** each follows the last on the same [port](../output.md#port)
- **One per port:** each part starts on the next port

## Direction

A segment is patched forward or in reverse along the wire.

Direction is separate from which end a [shape](./layout.md#shape) is drawn from.

## Diagnostic

A diagnostic

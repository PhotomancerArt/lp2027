# Backend resources

Each file in this directory describes what the [Backend](../_backend.md) knows about one kind of thing.

The thing itself is defined elsewhere, in its own [part](../../_intent.md#parts).

## Reach

A resource's reach says which Backends hold it.

### global

Sent [upstream](../_backend.md#upstream), and held by every Backend that has been given it.

Examples:

- [Project Resource](project/_project.md)
- [Account Resource](./account.md).

### local

Held only by the backend that it was made in, and meaningless elsewhere. Examples: [Studio](studio/_studio.md) and [Link](studio/link.md).

## Lifetime

A resource that cannot outlive another is that resource's child.

For example, a [Link](studio/link.md) ends when the [Studio](studio/_studio.md) holding it closes.

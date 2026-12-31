# Backend resources

Each file in this directory describes what the [Backend](../_backend.md) knows about one kind of thing.

The thing itself is defined elsewhere, in its own [part](../../_intent.md#parts).

## Reach

A resource's reach says which Backends hold it.

- **global:** held by Backend that knows about it, and is kept in sync between them. Examples: [Project](project/_project.md) and [Account](./account.md).
- **local:** held only by the backend that it was made in, and meaningless elsewhere. Examples: [Studio](./studio.md) and [Link](./link.md).

## Lifetime

Resources that cannot outlive another is the child of that resource.

For example, a [Link](./link.md) ends when the [Studio](./studio.md) holding it closes.

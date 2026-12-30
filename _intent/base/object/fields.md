# Object fields

Objects have standardized fields so their display can be generic.

- **display name:** user displayable name
- **description:** short markdown description of the object
- **icon:** small icon or image representing the thing
- **image:** larger image representing the thing
- **status:** status of the object
- **facts:** list of short label/value pairs about the object

> TODO: Levels of detail?

## Icon

A [tagged union](../../_sdlc/design.md#tagged-unions) of what to show when an icon is needed:

- a predefined icon from whatever icon libraries we support
- a custom icon

## Status

Status of the object, probably indicating the presence of any [diagnostics](../diagnostic.md).

> TODO: Flesh out status

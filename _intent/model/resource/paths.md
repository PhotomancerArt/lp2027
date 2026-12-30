# Resource paths

A resource path identifies one resource or collection, and is its stable, canonical identifier.

Paths follow [AEP-122](https://aep.dev/122).

Example: `projects/f29zafx41`

## Form

A path is one or more components separated by `/`.

Components alternate between a [collection](./collection.md) name and an [ID](../ids.md) in that collection.

- A path ending in an ID names a resource: `projects/f29zafx41`
- A path ending in a collection name names a collection: `projects`, `projects/f29zafx41/revisions`

A path has no leading or trailing `/`, no empty component, and no host.

## Collection names

A collection name is plural, lowercase, `kebab-case`, and starts with a letter.

## Equality

A path is always written with every ID in its canonical form.

Two paths are the same iff their strings are equal.

## Invalid paths

A string that is not a valid path is rejected with the reason, and is never repaired.

Lenient reading happens only where [IDs are converted](../ids.md#conversion), such as in URLs.

## API

- parse a string into a path, or say why it is not one
- write a path as its string
- get a path's parent, its collection name, and its ID
- make the path of a child collection or resource

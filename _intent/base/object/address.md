# Object addresses

Every [object](_object.md) is identified by a string **address**.

## Form

- A resource or collection: its [path](../resource/paths.md). `projects/abc123`
- An object inside a resource: `<resource-path>#<object-id>`. `projects/abc123#output1`
- An [action](actions.ux.md) on either: `<address>:<method>`. `projects/abc123#output1:remove`

`#` and `:` never appear in a path, an object ID, or a method, so an address splits in exactly one way.

This follows URLs, where the fragment names something within the resource ([RFC 3986](https://www.rfc-editor.org/rfc/rfc3986#section-3.5)), and [AEP-136](https://aep.dev/136) for the method.

## Object IDs

An object ID is unique within its resource and is never reused.

It does not say where the object sits inside the resource, so moving an object does not change its address.

## Methods

A method is a lowercase, `kebab-case` verb.

## Resolving

An address is resolved by getting the resource at its path, then finding the object ID within it.

An address may name nothing. That is reported as not found, and nothing is guessed.

## In a URL

An object's address is its resource's URL with the object ID as the fragment.

A page has at most one object [selected](../../studio/selection.md) this way.

## API

- parse a string into an address, or say why it is not one
- write an address as its string
- get an address's path, object ID, and method

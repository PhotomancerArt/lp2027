# Object actions

Actions are the things that can be done to an object.

They carry information about how they should be displayed in the UI, including:

- display name
- icon
- destructive
- confirm
- priority (primary, secondary, tertiary)
- method

Actions can represent client-side or server side work.

Server-side actions say which [operation](../resource/operation.md) they call.

## Address

Actions are identified by: `<object-address>:<method>`

Example: `projects/abc123#output1:remove`

## Presentation

Actions can present themselves in various standard ways, including:

- Buttons
- Toolbar icon buttons
- Menu items

## Destructive

Destructive actions are shown in a styling indicating danger.

## Confirm

Confirmed actions present using an arm/confirm pattern: they have to be clicked twice to perform them.

# Object presentations

Objects know how to render themselves in different presentations.

The presentation of an object is decided by its container.

Smaller presentations allow the user to dive deeper into the object, following the principle of [progressive disclosure](../../studio/principles.md#progressive-disclosure).

All objects support [mention](#mention), [card](#card), and [row](#row) presentation.

[Resources](../resource/_resource.md) support [pane](#pane) and [page](#page).

## Mention

The simplest presentation, an `inline` or `inline-block` summary of the object.

The default behavior is to show the [card](#card) in a [popover](../../studio/components/popover.md).

## Card

A more detailed view of the object with bounded size (non-scrolling) used in grids and similar containers.

## Row

A row representing the object in a table.

## Pane

A single [pane](../../studio/layout.md#pane) view of the object.

This is the standard most detailed view of an object, as it would be seen on a phone screen or one pane of a larger breakpoint's layout.

## Page

A full page display of the object, using a [layout](../../studio/layout.md).

It defaults to a single pane layout of the [pane](#pane) presentation.

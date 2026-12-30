# Project

A project is the authored definition of what the [engine](../engine/_engine.md) can play.

It is the central [resource](../base/resource/_resource.md) of LightPlayer: all authoring happens in a project.

## Contents

Everything authored in a project is an [object](../base/object/_object.md) inside it, addressed by `projects/<id>#<object-id>`

- [patterns](pattern.md)
- [fixtures](fixture/_fixture.md)
- [outputs](output.md)
- [presets](preset.md)

## Identity

Projects are identified by a [secure UID](../base/ids.md#secure-uids), made by the app when the project is created, with no network.

## Display name

A project has a display name, which can change and need not be unique.

## Board

A project is made for one [board](../controller/controllers/firmware/board.md).

Its outputs use that board's pins.

## Controllers

A project lists the [controllers](../controller/_controller.md) it is installed on.

A simulated controller is always available, and is not listed.

## Revisions

Every change to a project makes a new revision.

Revisions are identified by a hash of their contents.

Revisions mention their parent revision(s), which form a git-like version graph.

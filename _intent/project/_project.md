# Project

A Project is the authored definition of what the [engine](../engine/_engine.md) can play.

Backends store them as the [Project Resource](../backend/resources/project/_project.md).

Projects have:

- [Fields](#fields)
- [Contents](./content/_content.md) - it's authored objects
- [Controls](./controls.md) - which say how the project should run

## Fields

- `id`: a [secure UID](../base/ids.md#secure-uids), made by the app when the project is created, with no network.
- `display_name`: User provided name for the project
- `board`: The [Board](../controller/controllers/firmware/board.md) the project runs on

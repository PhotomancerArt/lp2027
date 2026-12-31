# Studio

Studio is the main user-facing application of LightPlayer, hosted at `lightplayer.app` or a sub-domain of it.

Its frontend provides:

- [Project](../project/_project.md) authoring
- [Controller](../controller/_controller.md) management

It also provides:

- Hosting [Web Worker Controller](../controller/_controller.md) for simulation
- Holding Bluetooth and USB [Links](../base/link.md) to connected firmware Controllers

It is a web app.

It talks to the [Backend](../backend/_backend.md) about what other things exist, and directly to Controllers over a Links it holds.

## Intent

Intent that is directly related to the Studio frontend is kept in this directory.

Much of the intent that describes the ux is kept in `.ux.md` files in other places.

Those files describe the portion of the Studio UX that pertains to that concept.

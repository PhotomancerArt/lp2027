---
kind: resource
singular: controller
plural: controllers
path: controllers/<id>
reach: global
---

# Controller resource

Represents a known [Controller](../../controller/_controller.md) instance, giving it identity.

The Controller resource manages both local controllers, such as simulations, and remote controllers.

It knows about:

- The [Links](studio/link.md) connected to it
- Its [host](#host)
- The [Project](./project) running on it, if any
- Its [Settings](../../project/settings.md)

## Host

A Controller's host is what started it and can stop it.

[Firmware Controllers](../../controller/controllers/firmware/_firmware.md) have no host. They run directly on their [Machine](../../base/machine.md).

[Web Worker Controllers](../../controller/controllers/web-worker/_web-worker.md) are hosted by a [Studio](studio/_studio.md).

[App Controllers](../../controller/controllers/app/_app.md) may be standalone, or hosted by a [Backend](../_backend.md).

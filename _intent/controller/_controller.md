# Controller

A Controller is an instance of LightPlayer, running one [Project](../project/_project.md) on the [Engine](../engine/_engine.md).

The controller can run as:

- [firmware](controllers/firmware/_firmware.md) on an embedded device
- an [app](controllers/app/_app.md) on a desktop or server os
- a [web-worker](controllers/web-worker/_web-worker.md) in a browser

## Identity

Each controller has a unique, permanent identity, such as its MAC address.

If a device can run multiple instances of LightPlayer, such as a desktop machine, each instance of it has its own identity, and is its own logical controller.

## Filesystem

Controllers have access to a filesystem to store their configuration, project, and anything else they need.

In multi-controller environments, this may be one directory in a larger filesystem.

In single-controller environments, this may be the root of a filesystem, such as the [embedded filesystem](shared/filesystem.md).

Controllers never access files outside their portion of the filesystem.

## World

The Controller is what provides the [World](../base/world.md) to the Engine.

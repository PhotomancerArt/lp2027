# Controller

- Resource type: `controller`
- Resource path: `controllers/<id>`

A controller is the logical system that runs LightPlayer's [engine](engine.md), running one [project](./project/_project.md).

Usually, a controller runs on a [board](./board.md).

## Simulation

Controllers can be simulated, running inside [Studio](../zones/app/studio.md) for previewing hardware, or [dev](../zones/dev/_dev.md) tooling for testing and measurement.

## Identity

Each controller has a unique, permanent identity, such as its MAC address.

If a device can run multiple instances of LightPlayer, such as a desktop machine, each instance of it has its own identity, and is its own logical controller.

## Filesystem

Controllers have access to a filesystem to store their configuration, project, and anything else they need.

In multi-controller environments, this may be one directory in a larger filesystem.

In single-controller environments, this may be the root of a filesystem, such as the [embedded filesystem](../zones/portable/filesystem.md).

Controllers never access files outside their portion of the filesystem.

## Store

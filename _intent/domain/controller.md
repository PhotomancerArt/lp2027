# Controller

A controller is the logical system that runs LightPlayer [firmware](engine.md).

Usually, a controller runs on a [board](./board.md).

## Simulation

Controllers can be simulated, running inside [Studio](../zones/app/studio.md) for previewing hardware, or [dev](../zones/dev/_dev.md) tooling for testing and measurement.

## Identity

Each controller has a unique, permanent identity, such as its mac address.

If a device can run multiple instances of LightPlayer, such as a desktop machine, each instance of it has its own identity, and is its own logical controller.

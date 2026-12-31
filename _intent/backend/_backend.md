# Backend

LightPlayer's Backend is the orchestrator between [Controllers](../controller/_controller.md) and [Studios](../studio/_studio.md).  

It provides access to, and manages the things in the [World](../base/world.md), and provides an API so other [Parts](../_intent.md#parts) can interact with those things.

The Backend represents these things as [resources](./resources/_resources.md), following a [Resource-oriented design](https://aep.dev/121).

## Rules

### Keeps track

The Backend knows what exists

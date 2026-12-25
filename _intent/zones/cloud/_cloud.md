# Cloud zone

The cloud zone holds code that runs on cloud infrastructure, serving the [app](../app/_app.md) and [firmware](../firmware/_firmware.md) zones.

It runs in docker containers using ARM or x86 architecture.

It has ample compute and memory resources, but generally not as much as the [app](../app/_app.md) zone.

Concurrency is a key expectation, handling many API calls at once, and often running and coordinating across many servers.

## Rules

### Optionality

The [app](../app/_app.md) and [firmware](../firmware/_firmware.md) can always run without the cloud available.

No login screen or other wall prevents users from using the app or firmware without the cloud.

The cloud system provides storage, sharing, and remote access, but is never required to build light art.

### Unreliable network

A primary use case for the system is to run in environments with zero or poor network coverage.

This is a key design consideration of all communication systems.

The code related to sync and any other cloud function is tested in simulated poor network conditions, to ensure the app's [Background sync](../app/_app.md#background-sync) rule holds.

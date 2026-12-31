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

A Controller has access to a filesystem to store its configuration, project, and anything else they need.

In multi-controller environments, this may be one directory in a larger filesystem.

In single-controller environments, this may be the root of a filesystem, such as the [embedded filesystem](shared/filesystem.md).

A Controller can never access files outside its portion of the filesystem.

## IO

A Controller owns the IO which is given to the Engine.

## Enrollment

A Controller may be enrolled with a [Backend](../backend/_backend.md).

A Controller keeps an [Uplink](#uplink) with the Backend it is enrolled with.

## Uplink

An Uplink is the connection initiated by a Controller to a Backend.

It is held open to allow a Controller to establish a Link.

It lets the Controller tell the Backend about itself, so its [Controller Resource](../backend/resources/controller.md) can be kept up-to-date.
This maintains the [Push, not pull](../backend/_backend.md#push-not-pull) design.

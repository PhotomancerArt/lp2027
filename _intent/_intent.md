# LightPlayer 2027

LightPlayer is a system that makes building, running, and sharing light art as easy and intuitive as possible.

The architecture is described in three dimensions, each answering a different question.

LightPlayer is designed and built according to its [SDLC](sdlc/_sdlc.md), for the people described in its [UX](ux/_ux.md)

## Parts

Parts are the major components that LightPlayer is made of.

They are the first level of organization, for intent and for code.

- [Studio](./studio/_studio.md): the user-facing application
- [Backend](./backend/_backend.md): handles resources, storage, and coordination
- [Controller](./controller/_controller.md): an instance of LightPlayer running a project
- [Engine](./engine/_engine.md): runs a project inside a controller
- [Project](./project/_project.md): what is authored and played
- [Base](./base/_base.md): concepts every part shares

## Zones

[Zones](./zones/_zones.md) are the rules code is built under, set by where it runs and under what constraints.

Every piece of code is in one part and under one zone.

## Layers

Layers are how code and intent are structured in each part, following a three layer model:

- storage
- logic
- view (`ux`)

Concepts live in one place in the intent, with each layer living side by side.

Some intent files call out their layer explicitly with a `.ux.md` or similar extension.

This may be more formalized going forward.

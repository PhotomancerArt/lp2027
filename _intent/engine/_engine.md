# Engine

The Engine is the code that plays a [Project](../project/_project.md) controlling the lights.

The Engine is [portable](../zones/portable.md) and runs inside a [Controller](../controller/_controller.md), which provides it access to the outside [World](../base/world.md).

The Engine contains no direct IO code of its own.
Those are provided by the Controller.

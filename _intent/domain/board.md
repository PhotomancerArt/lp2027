# Board

- Resource type: `board`
- Resource path: `boards/<slug>`

A board is a kind of hardware that runs a single [controller](./controller.md).

A machine that can run multiple instances of LightPlayer, such as a desktop computer, is not a board.

Boards are often also [output devices](./project/output.md), directly controlling [lamps](./lamp.md).

Examples include:

- A [Seeed Studio XIAO ESP32-S3](https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html)
- ESP32-based controllers like the [ESP32 WLED LED Strip Light Controller](https://www.amazon.com/dp/B0F8NWLKGP)

## Identity

Boards are identified by a [slug](../model/ids.md#slugs).

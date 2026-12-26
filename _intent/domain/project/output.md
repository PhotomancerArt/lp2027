# Output device

An output device is a logical device that controls [lamps](../lamp.md) and other hardware.

It may represent local ports on the [controller](../controller.md) or some other peripheral or piece of hardware accessible by network.

Examples include:

- An ESP32's GPIO pins configured to send WS281x data
- An [Advatek](https://www.advateklighting.com/) PixLite or similar connected via Ethernet
- A USB DMX adapter
- A remote [WLED](https://github.com/wled/WLED) or similar device

## Ports

An output device can have many ports.

Each represents a logical set of control channels that are specified together.

## Control channels

Each port has an ordered set of control channels, each of which represents the smallest division of control in LightPlayer.

When controlling lamps, each control channel generally corresponds to a lamp's [color channel](../lamp.md#color-channels).

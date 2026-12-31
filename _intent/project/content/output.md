# Output device

An output device is a logical device that controls [lamps](../../engine/lamp.md) and other hardware.

It may represent local ports on the [controller](../../controller/_controller.md) or some other peripheral or piece of hardware accessible by network.

Examples include:

- An ESP32's GPIO pins configured to send WS281x data
- An [Advatek](https://www.advateklighting.com/) PixLite or similar connected via Ethernet
- A USB DMX adapter
- A remote [WLED](https://github.com/wled/WLED) or similar device

## Port

An output device can have many ports.

Each represents a logical set of control channels that are specified together.

The [channels](#control-channel) on a port are grouped into [spans](#span).

## Control channel

Each port has an ordered set of control channels, each of which represents the smallest division of control in LightPlayer.

When controlling lamps, each control channel generally corresponds to a lamp's [color channel](../../engine/lamp.md#color-channels).

## Span

A span is a [segment](#segment) or a [gap](#gap) on a [port](#port).

Spans are how ports are displayed in the UI.

They start at an [address](#address) and have a length in channels.

## Segment

A segment is a group of [channels](#control-channel) associated with

## Gap

An empty [span](#span), representing the space before, after, or between [segments](#segment).

## Address

Specifies an output, port, and channel.

# UX Principles

These are the general principles that the UX follows.

They do not directly specify any feature, but should be followed when implementing features, and can be linked to by other intent when needed.

## Progressive disclosure

Information is presented to users on a "need to know" basis starting with a simple presentation, and allowing them to go deeper if they wish.

The analogy is an industrial control box's front panel (like for a pumping station) with a simple face: A "OFF/AUTO/MANUAL" switch and a few lights: power, running, fault.

Most users can easily interact with the panel, and they quickly know if things are working or not.

If there is a fault, they can dive deeper:

Open the panel lid, and inside, there are more switches and displays: circuit breakers, voltage meters, etc.

A technician or power user can likely diagnose and correct an expected fault using this layer.

If that's not enough, dive deeper:

The raceway coverings can be removed, and then access to the raw connections, wire labels, and terminals is revealed.

Here, the lowest level of work can be done: test points can be measured, wires can be removed, connections traced, etc.

LightPlayer should be like this.

A [controller](./domain/controller.md) might show itself as `<name> <sync> <status>`

Clicking on it might show a popover with more details, where each item from the "panel" is a section.

The "connection" section might have a row for each kind of link: USB, Bluetooth, network, cloud.

Each of those rows would further expand to show technical details like MAC address, IPs, etc.

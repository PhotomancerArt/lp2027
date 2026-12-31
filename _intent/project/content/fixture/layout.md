# Layout

A [fixture's](_fixture.md) layout is a tree of authored [parts](#part), arranged in the fixture's [space](_fixture.md#space).

## Part

A part is one authored thing in the layout tree.

### Shape

A shape is a part that is drawn, and places lamps in or on it.

Shapes are one of:

- Path: lamps evenly spaced along one open, SVG-like path.
- Circle: _future_ lamps in concentric rings, as in <https://www.amazon.com/dp/B09W24T964>
- Grid: _future_ lamps in rows and columns, as in <https://www.amazon.com/dp/B088BTYJH6>
- Points: _future_

## Group

A group is a part that holds other parts.

## Repeat

A repeat is a part that holds one part and makes copies of it.

Repeats can be:

- Radial: copies turned around a center point
- Grid: _future_ copies in rows and columns with even spacing.

## Segment

A segment is a run of [lamps](../../../engine/lamp.md) that are wired one after another.

Segments are the only direct holders of lamps.

A [shape](#shape) makes one or more segments.

## Lamp

Within a fixture, a [lamp](../../../engine/lamp.md) has a position in the layout and an index in its containing segment.

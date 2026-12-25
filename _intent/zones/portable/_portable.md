# Portable zone

The portable zone holds code that is shared between the other zones.

It holds most of the core domain logic and ideas, which must run everywhere.

## Rules

### Runs everywhere

Portable code builds and runs in every other zone.

It must therefore adhere to the rules of every other zone, most notably the resource constraint rules of the [firmware zone](../firmware/_firmware.md).

### No IO

Portable code does not perform any IO directly.
The zone (and tests) that use it supply the IO, time, and randomness.

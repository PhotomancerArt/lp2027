# Firmware zone

The firmware zone holds the code that runs on the embedded devices that run the engine and control the show.

Most code in this zone is hardware-specific, and can only run on device or in emulators.

The core domain-specific code that runs on device is mostly kept in the [portable zone](../portable/_portable.md), which adheres to the same standards.

## Target hardware

The LightPlayer engine's primary target is embedded systems.

They vary significantly in capabilities, but are all esp32-class as of this writing.

Exact hardware targets and limitations are kept in the codebase.

The following SoCs are supported, with exact configurations coming later:

- esp32v3
- esp32c6
- esp32s3

## Rules

### No std

Firmware code is `no_std`.


### Resource use


Firmware code is subject to the tightest resource limits of the zones: memory, flash (program size), and CPU time.
Resource use is budgeted and measured, with ratcheting tests on CI.

Resource use is a primary design-time consideration for this code, and is taken into account when choosing data structures, algorithms, and approaches.
Inspiration is taken from other embedded solutions, rather than just from related domain projects.

### Host testability

On-device testing is difficult because access to hardware is limited, slow, and tricky to measure.

On-host testability is a primary design-time consideration, and is part of the requirements.

Emulators and other simulation techniques are built and used as part of development, not after the fact.

Hardware is primarily used to validate the simulation tools, and as a final validation pass during development.

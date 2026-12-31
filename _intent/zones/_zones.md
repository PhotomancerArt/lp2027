# Zones

A Zone is a set of rules that code is built under, set by where and when the code runs.

Zones say what code may assume about its environment, what it may depend on, what limits it must work within, and how it is tested.

[Parts](../_intent.md#parts) are the main unit of code organization, each having code in several Zones, following that Zone's rules.

[Domain-specific](../backend/_backend.md) ideas that affect many zones should be defined there.

- [`dev`](./dev/_dev.md): code that runs during development

- [`app`](./app/_app.md): code that runs on end user machines

- [`cloud`](./cloud/_cloud.md): code that runs in the cloud

- [`firmware`](./firmware/_firmware.md): code that runs on device, often with limited resources

- [`portable`](portable.md): code that runs everywhere

## Rules

### Dependencies

- All zones may use `portable` zone code

- `portable` zone code depend only on other `portable` code

- `app`, `cloud`, and `firmware` do not use each other's code, they communicate through the interfaces in `portable`

- `dev` may use any zone to build, validate, and measure the system.

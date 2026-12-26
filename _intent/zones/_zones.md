# Zones

Zones are where and when code runs in LightPlayer.

They serve as the first level of code organization and specify the rules by which each is designed and built.

[Domain-specific](../domain/_domain.md) ideas that affect many zones should be defined there.

- [`dev`](./dev/_dev.md): code that runs during development

- [`app`](./app/_app.md): code that runs on end user machines

- [`cloud`](./cloud/_cloud.md): code that runs in the cloud

- [`firmware`](./firmware/_firmware.md): code that runs on device, often with limited resources

- [`portable`](./portable/_portable.md): code that runs everywhere

## Rules

### Dependencies

- All zones may use `portable` zone code

- `portable` zone crates depend only on other `portable` code

- `app`, `cloud`, and `firmware` do not use each other's code, they communicate through the interfaces in `portable`

- `dev` may use any zone to build, validate, and measure the system.

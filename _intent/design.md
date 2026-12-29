# Design patterns

These design patterns shape the code in every [zone](./zones/_zones.md).

Most exist so that tests are the first consumer of every part of the system.

## Ports and adapters

Code that depends on the outside world reaches it through an interface it owns.

Each interface has at least two implementations, and at least one is self-contained: it is fully functional using nothing outside the process.

Where practical, implementations are named for what they are, not where they run:

- `MemoryDatastore` over `FakeDatastore`
- `IncrementingClock` over `TestClock`
- `FilesystemBlobStore` over `LocalBlobStore`

These implementations are composed for the various places the system runs:

- in tests
- on local dev machines
- in browsers
- on embedded systems
- on servers

## Implementations over mocks

Tests use working, self-contained implementations instead of mocks where possible, because they are less fragile, shorter, and more reusable.
These self-contained implementations are similar to the "fakes" concept in other systems.

Interfaces often have several implementations, at different levels of fidelity: a memory filesystem, an emulated flash filesystem, a real one.

A test uses the simplest implementation that can show the behavior it checks.

Each interface has one test suite that runs against every implementation, checking the shared behavior and each capability the implementation claims.

## Capabilities

Some interfaces have optional features, called _capabilities_.

The interface enumerates them, and each implementation says which it supports.

## Composition

The system is made of parts that receive what they depend on.
Wiring happens in one place per running system.

A running app is just one wiring of those parts among many, and is not a "primary" use of the parts.

## Introspection

Where practical, the system is capable of describing itself, including:

- the shape of data
- its operations it offers and how to use them

This metadata is anchored to the code that it describes, and is used to build the UI (data-driven UI), agent actions, and documentation.

Its generation and storage is optional, and can be omitted in resource constrained environments like the [firmware zone](./zones/firmware/_firmware.md).

## Test worlds

A "test world" is everything about the app being run in a test, including its wiring, test data, and all external resources.

A world is built in code, with sane defaults that each test overrides only where it needs to.

World definitions are reused across tests, while each test gets its own isolated world, which keeps tests short and independent of each other.

## Humble views

Testing view-layer code is hard: these tests tend to be slow and fragile.

Frontend code is therefore broken into two main layers:

- UX layer where the logic and domain state is kept
- View layer where the view and view state is kept

The UX layer describes the view it wants using a shared model, and the view shows it.
Events from the view travel back up to the UX where the change is handled.

Most app behavior can be unit tested independently of the view.

Most view behavior can be tested independent of the app, using component testing approaches like storybook.

There are multiple consumers of the UX layer:

- behavior tests
- the app's agent tools
- the actual UI components

## Tagged unions

Tagged unions are standardized and used liberally in the application to allow future expansion and give semantic meaning over booleans and other simpler data types.

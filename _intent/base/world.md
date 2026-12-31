# World

The World is everything that any part of the system may need to access that is outside itself.

This includes:

- IO and filesystem
- time
- The [Backend](../backend/_backend.md) and its resources

## Test World

A primary use of the concept is in testing.

A Test World is everything the code under test might need to access.

Most tests start by setting up a World, in which the code runs.

# Dev zone

The dev zone holds code run during development of the application by its [Developers](../ux/roles.md#developer).

This includes standalone test suites, emulators, codegen, and other similar tools.

It is expected to run on development desktop or laptops, and on CI/CD docker containers.

It supports x86 and ARM64 architectures.

To the extent possible, dev zone code can be parallelized and cached for optimal performance in docker and across many CI/CD workers.

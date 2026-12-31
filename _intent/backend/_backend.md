# Backend

LightPlayer's Backend is how [Controllers](../controller/_controller.md) and [Studios](../studio/_studio.md) know about anything other than themselves.  

It holds [Resources](./resources/_resources.md), and provides an API so other [Parts](../_intent.md#parts) can interact with them.

It follows a [Resource-oriented design](https://aep.dev/121).

There are several kinds of Backend:

- [Browser Backends](backends/browser.md)
- [Cloud Backends](./backends/cloud.md)

## Upstream

A Backend may have an upstream: another Backend it syncs with.

- A [Browser Backend](backends/browser.md)'s upstream is a [Cloud Backend](./backends/cloud.md)
- Cloud Backends have none

In the future, [Network Backends](./backends/network.md) may be supported.

A Backend sends its [global](./resources/_resources.md#global) resources upstream, and takes from upstream the ones it has been given.

Therefore, a Backend stores everything global from all its downstream Backends.

## Rules

### Keeps track

The Backend knows what exists, and stores things that must last.

### No IO

The Backend does not directly reach hardware.

Controllers do, and Studios hold the [Links](../base/link.md) to them.

### Push, not pull

Studios and Controllers tell the Backend about themselves.

Backends do not reach out to Controllers on their own.

The Backend keeps what it was last told, and says when it was told.

### Works alone

A Backend is fully functional without its upstream.

This allows Studio to run without access to a network, and without caring about the availability of the upstream.
That is the duty of the Browser Backend.

What Backends cannot do themselves, they pass upstream, and they plainly say when they cannot do something because of the upstream being unreachable.

This is what makes LightPlayer [local-first](https://www.inkandswitch.com/essay/local-first/): a user's work lives in the Backend on their own device, and the upstream adds backup and sharing.

### One upstream for life

A Backend keeps the same upstream once it has one.

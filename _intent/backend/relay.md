# Backend Relay

Future work.

The Backend's Relay allows [Studio](../studio/_studio.md) to establish a [Link](../base/link.md) to a [Controller](../controller/_controller.md) through the network, when the Studio cannot directly reach out to the Controller.

## Rules

### Carries, never reads

A Link through the Relay is sealed between the Studio and the Controller.

The Relay passes it along and cannon read or change it.

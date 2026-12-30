# Resource store

A store holds [resources](_resource.md) and implements their [operations](operation.md).

A resource can be held by several stores at once. No store's copy is the original.

Every store offers the same operations, so code that uses one does not depend on which it is.

- [local store](../../backend/store.md)
- [cloud store](../../zones/cloud/store.md)
- [controller](../../controller/_controller.md), a small store that stores one project revision

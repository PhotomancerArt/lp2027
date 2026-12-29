# Resource

A resource is the unit of change, revision, transfer, and permissions.

All resources are [objects](../object/_object.md) and each has a [page](../object/presentations.ux.md#page) at a [path](./path.md).

## Model

Resources form a hierarchy of alternating nested resources and collections, each supporting a small number of methods.

The model is inspired by [AEP-121](https://aep.dev/121/).

## Storage

Actual data storage may vary from the resource model, but resources are the canonical way its authors conceptualize the model.

## What is a resource?

The exact line of what should be a separate resource is a judgment call.

As a general rule, something is a resource if it is created, stored, synced, versioned, and shared as one thing.

If it makes sense to create, update, or share only a portion of it, then it may want to be split into multiple resources.

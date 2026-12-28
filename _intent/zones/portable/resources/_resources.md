# Resources

LightPlayer's conceptual data model and API follows a resource-oriented design, per [AEP-121](https://aep.dev/121/).

Actual data storage may vary from the resource model, but resources are the canonical way its authors conceptualize the model.

Resources form a hierarchy of alternating nested resources and collections, each supporting a small number of methods.

## What is a resource?

The exact line of what should be a separate resource is a judgment call.

As a general rule, something is a resource if it is created, stored, synced, versioned, and shared as one thing.

If it makes sense to create, update, or share only a portion of it, then it may want to be split into multiple resources.

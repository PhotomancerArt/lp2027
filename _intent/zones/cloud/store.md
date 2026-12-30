# Cloud store

The cloud store is the remote storage and logic implementation for [resources](../../model/resource/_resource.md).

It handles [authentication](./authentication/_authentication.md) and [authorization](./authorization/_authorization.md).

## Cloud-only operations

Some operations are marked as cloud-only, and are only implemented in the cloud store, because they involve other people.

- signing in
- sharing a resource, and seeing what was shared with you
- getting a resource this device has never held

When the cloud is not reachable, Studio shows these as unavailable and says why.

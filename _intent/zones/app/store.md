# Local store

The app's local storage and operation implementation.

The app store can run independently of the [cloud store](../cloud/store.md), allowing the app to run offline.

It is what the app talks to, keeping in sync with the cloud when it is available, and running locally when it isn't.

Once the cloud is available again, changes are synchronized with it.

The local store provides no [authorization](../cloud/authorization) and when it doesn't have a cloud-provided authentication [principal](../cloud/authentication/principal.md) it uses a local-only one.

## Implementations

- in memory
- the browser's storage

## Rules

### Works with no network

Everything in the local store can be read and changed with no connection.

### Survives closing

What is stored is still there when Studio is closed and opened again.

### Not a backup

A browser may clear its storage.

Studio says when a project exists only on this device, and the cloud is the backup.

### Remembers what it last knew

Studio keeps the last hello it heard from each controller, so a controller that is out of reach is still shown, as it was.

### One writer at a time

Two tabs of Studio on one device share one local store, and never overwrite each other's changes.

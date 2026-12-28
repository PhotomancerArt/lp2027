# IDs

LightPlayer uses several types of identifiers.

Each is defined here for standardization.

Every kind of ID is a valid resource ID under [AEP-122](https://aep.dev/122): lowercase, starting with a letter, at most 63 characters, and never changed once created.

## Slugs

Slugs are `kebab-cased` ids, chosen by a user or LightPlayer's authors.

They follow the format [AEP-122](https://aep.dev/122) gives for user-settable IDs.

## Short UIDs

Alphanumeric UIDs, with enough entropy to not collide when one party generates them all.

Used when a short, friendly ID is needed in a URL or other human-viewable location, and when security isn't provided by unguessability.

## Secure UIDs

Alphanumeric UIDs, AEP-compatible, with enough entropy to not be guessable, and so to never collide.

Any device can generate one with no network, and gives it to the cloud as the resource's ID on create, as [AEP-133](https://aep.dev/133) allows.

## Hardware IDs

IDs read from the hardware and not chosen, such as a [controller's](../../domain/controller.md) MAC address.

## Representation

### Canonical form

Every ID has exactly one canonical string representation, which is its [AEP-122](https://aep.dev/122) form.

The canonical form is what is stored, compared, logged, and used in resource paths and URLs.

Two IDs are the same iff their canonical forms are equal.

Crockford's base-32 is used as the alphabet.

### Scope

An ID is unique only within its [collection](resources/collections.md), and IDs do not say what kind of thing they identify.

Wherever the kind is not already known, the [resource path](resources/paths.md) is used, such as `projects/k3f9...`.

All IDs in one collection are of the same form.

### Conversion

Any other form of an ID, such as a native hardware ID, is converted to and from the canonical form at the boundaries of the system.

Conversion is bidirectional and reversible.

Reading is lenient and writing is strict: every common spelling of a foreign ID is accepted, and one is produced.

In URLs, common spellings are redirected to their canonical spellings.

### Binary form

IDs have a canonical binary representation, which converts exactly to and from its canonical form.

If there is a standard binary form, such as for a hardware ID, it is used.

The binary form is used when serializing the container of the ID to binary.

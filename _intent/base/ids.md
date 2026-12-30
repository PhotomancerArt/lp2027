# IDs

LightPlayer uses several types of identifiers.

Each is defined here for standardization.

Every kind of ID is made of lowercase letters, digits, and hyphens, is at most 63 characters, and is never changed once created, following [AEP-122](https://aep.dev/122).

## Slugs

Slugs are `kebab-cased` ids, chosen by a user or LightPlayer's authors.

A slug starts with a letter, does not end with a hyphen, and has no two hyphens in a row.

Example: `xiao-esp32s3`

They follow the format [AEP-122](https://aep.dev/122) gives for user-settable IDs.

## Short UIDs

Alphanumeric UIDs, with enough entropy to not collide when one party generates them all.

Used when a short, friendly ID is needed in a URL or other human-viewable location, and when security isn't provided by unguessability.

A short UID is 40 random bits, written as 8 characters.

Only a party that can check for an existing ID generates them.

Example: `k3f9x2mp`

## Secure UIDs

Alphanumeric UIDs, AEP-compatible, with enough entropy to not be guessable, and so to never collide.

Any device can generate one with no network, and gives it to the cloud as the resource's ID on create, as [AEP-133](https://aep.dev/133) allows.

A secure UID is 128 random bits, written as 26 characters.

Example: `3k9f2xmp7qv4tz8b1nd6wy5hjc`

## Hardware IDs

IDs read from the hardware and not chosen, such as a [controller's](../controller/_controller.md) MAC address.

A MAC address is written as 12 lowercase hexadecimal characters with no separators.

Example: `a0f26287b48c`, from `A0:F2:62:87:B4:8C`

## Representation

### Canonical form

Every ID has exactly one canonical string representation, which is its [AEP-122](https://aep.dev/122) form.

The canonical form is what is stored, compared, logged, and used in resource paths and URLs.

Two IDs are the same iff their canonical forms are equal.

Crockford's base-32 is used as the alphabet.

Short and secure UIDs are written in [Crockford's base-32](https://www.crockford.com/base32.html), in lowercase.

It has no `i`, `l`, `o`, or `u`, so an ID is hard to misread and cannot spell most words.

### Scope

An ID is unique only within its [collection](resource/collection.md), and IDs do not say what kind of thing they identify.

Wherever the kind is not already known, the [resource path](resource/paths.md) is used, such as `projects/k3f9...`.

All IDs in one collection are of the same form.

### Conversion

Any other form of an ID, such as a native hardware ID, is converted to and from the canonical form at the boundaries of the system.

Conversion is bidirectional and reversible.

Reading is lenient and writing is strict: every common spelling of a foreign ID is accepted, and one is produced.

- Any ID: upper case is read as lower case.
- A short or secure UID: `i` and `l` are read as `1`, and `o` as `0`.
- A MAC address: `:`, `-`, and `.` separators are ignored.

Anything else is rejected with the reason, and is never repaired.

In URLs, common spellings are redirected to their canonical spellings.

### Binary form

IDs have a canonical binary representation, which converts exactly to and from its canonical form.

If there is a standard binary form, such as for a hardware ID, it is used.

The binary form is used when serializing the container of the ID to binary.

- A short UID: 5 bytes
- A secure UID: 16 bytes
- A MAC address: its 6 bytes
- A slug: its characters, as ASCII

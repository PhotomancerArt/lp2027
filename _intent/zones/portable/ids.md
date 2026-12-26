# IDs

LightPlayer uses various types of identifiers.

They are defined here for standardization.

## Slugs

Slugs are `kebab-cased` ids, AEP-compatible

## Short UIDs

Alphanumeric UIDs, AEP-compatible, with enough entropy to be generated independently and not collide.

Used when a short, friendly ID is needed in a URL or other human-viewable location, and when security isn't provided by unguessability.

## Secure UIDs

Alphanumeric UIDs, AEP-compatible, with enough entropy to not be guessable.

## 
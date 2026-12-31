# Code hygiene

Hygiene tooling keeps the repo's markdown consistent, so its authors can write without attend to mechanical details.

A best effort is made to provide configs for VS Code and JetBrains to auto-configure these tools.

## Commands

`npm run check` runs every check, and makes no changes.

`npm run fix` applies every fix.

Each check has its own command, `npm run check:<name>`, and each one that can fix has `npm run fix:<name>`.

| Name | Checks | Fixes |
| --- | --- | --- |
| [`format`](#format) | markdown formatting | yes |
| [`terms`](#terms) | known slips of spelling, hyphenation, and casing | yes |
| [`spelling`](#spelling) | unknown words | no |
| [`links`](#links) | links that point at nothing | when a target was moved |
| [`names`](#names) | index files not named for their directory | no |

## Rules

### Fixes never change meaning

A fix changes how something is written, never what it says.

A finding with more than one possible answer is reported, and left for an author.

### Everything fixable is fixed by `fix`

`npm run fix` leaves nothing that a fix command could have fixed.

What remains in `npm run check` afterwards needs an author.

### Fix on save

Editors apply the fixes that concern only the saved file: `format` and `terms`.

## Checks

### Format

A linter formats markdown files.

### Terms

A terminology list is kept in `<repo>/terminology.txt`.

Each line is a `wrong -> right` pair for a known slip of spelling, hyphenation, or casing.

### Spelling

A spell checker catches unknown words.

A project dictionary is kept in `<repo>/dictionary.txt`.

### Links

Every relative link points at a file that exists, and every heading link at a heading that exists.

The fix repoints links whose target was moved or renamed.

It changes only link targets, and only when there is exactly one answer.

### Names

A directory's index file is named for the directory: `_<directory>.md`.

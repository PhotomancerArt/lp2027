# Code hygiene

A linter provides auto-formatting for markdown files.

A spell checker is configured to catch spelling mistakes.
A project dictionary is kept in `<repo>/dictionary.txt`

A best effort is made to provide configs for VS Code and JetBrains to auto-configure these tools.

## Tooling

### Terminology

A terminology list is kept in `<repo>/terminology.txt`.

Each line is a `wrong -> right` pair for a known slip of spelling, hyphenation, or casing.

Corrections never changes the meaning or makes a word choice.

### Commands

`npm run check` reports lint, terminology, and spelling findings without changing files.

`npm run fix` applies the terminology list and the Markdown auto-formatting.

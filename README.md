# LYRICS.ENV — ME.JS + YOU.JS = US.JS

## Getting started

Open `index.html` in a modern browser. No JavaScript installation is required.

## File structure

- **`you.js`** — Loads first and defines the helper objects and functions used by `me.js`.
- **`me.js`** — Contains the transcribed song-code. Its contents are not rewritten or modified by the helper file.

The helper layer also defines `track()` and makes `i` an alias of `me`, as both identifiers are referenced in the supplied code.

## Running the song-code

Click **"Run the song-code"** to execute the following functions:

- `chorus()`
- `enough()`
- `giveItAll()`

> **Note:** `forever()` is intentionally not called because it contains `while(true)`, which would create an infinite loop.
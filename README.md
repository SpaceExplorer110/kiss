# LYRICS.ENV — ME.JS + YOU.JS = US.JS

Made with ChatGPT and Github copilot.
I saw a video on Instagram from lyrics.env, who makes song lyrics as javascript code.\
I wanted to turn it into working code, but I don't have programming skills.
https://www.instagram.com/p/DhS5MYdhMsQ/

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

`forever()` is not started automatically because it is intentionally an endless loop.

The page has a **Show console / Show code** switch. **Show code** hides the console and shows `me.js` in a source panel.

`forever()` is kept in `me.js` for the source/code view, but it is not exposed or started by the page controls.

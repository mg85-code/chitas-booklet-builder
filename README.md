# Chitas Booklet Builder

Printable Chitas (חת״ת) booklets — Chumash with Rashi, Tehillim, Tanya, Hayom Yom, Rambam and more.
All text from Chabad.org. Pick a day, week or month, choose the sections, and print a booklet or save a PDF.

Live: https://mg85-code.github.io/chitas-booklet-builder/

## Data layout

The full Chabad.org text is split into weekly files under `assets/data/`
(`week-YYYY-MM-DD.js`, one Sunday–Saturday week per file) so no single file
is too large to push. `assets/data.js` is only the manifest listing those
week files; `index.html` loads the manifest, then loads and merges the
weekly files. On a weekly refresh, add or replace the relevant week file,
update the manifest list if a new week was added, and refresh the tiny
embedded index in `index.html` to match.

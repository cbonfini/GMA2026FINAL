# GMA2026 — Mother Cabrini Global Migration Academy (2026 edition)

The 2026 build of the Mother Cabrini Global Migration Academy faculty teaching course hub.
Base course site carried over from GMA101, with the design team's 2026
working-copy deliverables merged in: refreshed presentations with new
narration, 15 browser-playable interactives, and faculty downloads for
every module.

Module 1 is Julie's module, carried over unchanged.

## Structure
- `index.html` — course hub
- `modules/module-NN.html` — module pages (overview, outcomes, presentation,
  interactives, iceberg moment, readings, quiz, downloads, 2026 deliverables)
- `presentations/` — narrated lecture players (modules 04, 05, 07, 12 use the
  2026 designer decks; others show the prior deck until the new files land)
- `audio/module-NN/` — 2026 narration (per-slide MP3s); `presentations/audio/`
  holds the earlier narration used by the prior players
- `interactives/module-NN/` — browser-playable labs (SCORM copies in downloads)
- `downloads/module-NN/` — the design team's original files, untouched
- `NEEDS-ATTENTION.md` — open items / punch list

## Publishing (GitHub Pages)
Repo Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
Site: `https://<account>.github.io/GMA2026/`

## Ground rules
- Julie's Module 1 stays as-is.
- Designers' original files are never edited; brand consistency comes from the
  shared hub chrome and players.
- Nothing links to Google Drive — all assets ship in this repository.

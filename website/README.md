# Heartverse — Landing Page

Public project page for the university submission. Static site (HTML/CSS/JS,
no build step). The game itself lives in this repository's Godot project
(`project.godot`, `scenes/`, `scripts/`, …) — this folder is only the website.

## Run / preview

Open `index.html` directly, or serve the folder with any static server, e.g.:

```sh
cd website && python3 -m http.server 8000
# then visit http://localhost:8000
```

To publish publicly, GitHub Pages must be enabled for this repository
(Settings → Pages). Note: classic "deploy from a branch" only offers the
repository root or `/docs`, so publish this folder either with the
GitHub Actions static-HTML workflow (upload the `website/` folder as the
Pages artifact) or by copying it to `docs/`. Serving the repository root
also works for a plain `…/Ai/website/` URL.

## Going live: downloads & video (no redesign needed)

All release integration points are centralized at the top of `js/main.js`
(`SITE_CONFIG`):

- `windowsDownloadUrl` / `macDownloadUrl` — paste the final export URLs;
  the download buttons and status text activate automatically. Until
  then they render honest "Coming soon" states and never link anywhere.
- `videoUrl` — paste a hosted, web-friendly MP4 (the team's 6:06
  recording, `Screen Recording 2026-12-17 155925.mp4`, should be trimmed
  and transcoded before hosting; do not commit the raw 386 MB original).
  The poster/facade is replaced by a real `<video controls>` player.

## Media provenance

`screenshots` in `assets/img/` are genuine captures from the current game
build (see the game repo's `promo/README.md` for the full inventory,
selection rationale and demo-video assessment). They were copied into
`assets/img/` with descriptive filenames. No vendor assets are used.

## Still to add before final submission

- Final Windows/macOS export links (above).
- Hosted gameplay video URL (above).
- Short Oliver-indicator clip (approach → bubble → ask → bouncing dots →
  reply); the existing demo predates the indicator.
- Two-player co-op gameplay capture.
- Team photos / contact links and course information (footer placeholders).

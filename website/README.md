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

- `windowsDownloadUrl` / `macDownloadUrl` — currently the stable
  `releases/latest/download/…` URLs for Heartverse v1.0.0 on the game
  repository. The buttons upgrade to real download links automatically;
  future releases only need to replace the release assets (same
  filenames). SHA-256 checksums shown on the page must be updated to
  match any new release assets.
- Gameplay video: a native `<video controls>` player in `index.html`
  pointing at `assets/video/heartverse-gameplay.mp4` (19 MB, native
  1918×1080, H.264 CRF 21 re-encode of the team's 2:06 recording
  `Screen Recording 2026-12-22 040529.mp4`; the 139 MB original stays
  out of git). Poster frame: `assets/img/video-poster.jpg`.

## Media provenance

`screenshots` in `assets/img/` are genuine captures from the current game
build (see the game repo's `promo/README.md` for the full inventory,
selection rationale and demo-video assessment). They were copied into
`assets/img/` with descriptive filenames. No vendor assets are used.

## Still to add before final submission

- Final Windows/macOS export links (above).
- Short Oliver-indicator close-up clip (approach → bubble → ask → bouncing
  dots → reply) — the integrated demo shows the conversation but not a
  clear bubble close-up.
- Two-player co-op gameplay capture.
- Team photos / contact links and course information (footer placeholders).

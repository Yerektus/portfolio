# Yerdos Yerentalov — personal website

A personal website built as **TSIS #01 (Software Engineering, KBTU)** through a
documented vibe-coding workflow with **Claude Code**.

The main site is a dark, editorial one-page portfolio (large serif headings,
floating section navigation, soft colour glows) available in **Kazakh,
Russian and English**. An experimental 3D version — an Apple II on a desk whose
monitor boots into a classic-Mac Finder with the same content — is kept in the
code and opens only with `?view=3d` while it is being finished.

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [three.js](https://threejs.org) via React Three Fiber and drei (3D version only, lazy-loaded)
- Plain CSS, no CSS framework
- Static hosting: InfinityFree (Apache, `public/.htaccess`)

## Commands

```sh
npm install          # install dependencies
npm run dev          # local dev server on http://localhost:5173
npm run check        # typecheck + content checks + production build
npm run build        # production build into dist/
npm run preview      # serve dist/ locally
```

## Project structure

```
src/
  content/        en.ts, ru.ts, kk.ts — all text; types.ts — shared shape
  i18n.ts         language store (?lang=, saved choice, browser language)
  App.tsx         chooses the 3D or the text version, language/title/meta
  Stage3D.tsx     three.js canvas + loader (lazy chunk)
  scene/          3D scene: desk, Apple II, camera, CRT glass, hover outline
  screen/         in-monitor UI: boot sequence, Finder, CRT warp
  text/           text version (semantic HTML, responsive)
  audio/sound.ts  Web Audio sound bank
public/           models, sounds, images, crt-warp.png, .htaccess
docs/             requirements, design, UML, tests, AI workflow, launch
scripts/          automated content checks
tools/crt-warp/   generator for the CRT distortion map
```

## URL parameters

- `?lang=kk|ru|en` — language (also remembered in `localStorage`)
- `?view=3d` — experimental 3D version (desktop with WebGL only); default is the main site

## Deployment (InfinityFree)

1. `npm run check`
2. Upload the **contents** of `dist/` (including `.htaccess`) to `htdocs/`
   with the InfinityFree File Manager or FTP.
3. Enable the free SSL certificate for the subdomain and open the `https://` URL.

## Credits and licenses

Source code: MIT (see `LICENSE`). Third-party assets are listed in
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) — the Apple II model is
CC BY 4.0 and must stay credited.

# Yerdos Yerentalov — personal website

A personal website built as **TSIS #01 (Software Engineering, KBTU)** through a
documented vibe-coding workflow with **Claude Code**.

On a desktop the visitor sees a 3D Apple II on a desk; clicking it zooms into
the monitor, which boots into a classic-Mac Finder with the portfolio. Phones,
browsers without WebGL and anyone who presses "Text version" get a dark,
editorial one-page version (large serif headings, floating section navigation,
colour images) with the same content. Everything is available in **Kazakh,
Russian and English**.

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
- `?view=3d|text` — force a version (phones default to `text`)
- `?mode=machine` — the whole portfolio as plain Markdown (the "Machine" option of the switch at the bottom)

## Deployment (InfinityFree)

1. `npm run check`
2. Upload the **contents** of `dist/` (including `.htaccess`) to `htdocs/`
   with the InfinityFree File Manager or FTP.
3. Enable the free SSL certificate for the subdomain and open the `https://` URL.

## Credits and licenses

Source code: MIT (see `LICENSE`). Third-party assets are listed in
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) — the Apple II model is
CC BY 4.0 and must stay credited.

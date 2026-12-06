# Instructions for AI coding agents

## Scope

Personal website of Yerdos Yerentalov (KBTU, TSIS #01). Two views of the same
content: a 3D Apple II with a classic-Mac Finder on its screen, and an
accessible text version. Three languages: Kazakh (`kk`), Russian (`ru`),
English (`en`). Static site, no backend, no forms, no accounts.

## Commands

- `npm run dev` — dev server
- `npm run check` — must pass before every commit (typecheck, content checks, build)

## Conventions

- **All visible text lives in `src/content/{en,ru,kk}.ts`.** Never hard-code
  user-facing strings in components. Add a field to `src/content/types.ts`
  first, then fill it in all three languages.
- **Only truthful content.** Do not invent jobs, dates, metrics, grades or
  skills. If information is missing, leave the field empty and ask the owner.
- **Privacy:** never add phone numbers, home address, grades, documents or
  photos of other people.
- Keep three.js out of the main bundle: 3D code is imported only from
  `src/Stage3D.tsx` (lazy).
- The in-screen UI is warped by an SVG filter; pointer events are remapped in
  `MacScreen.tsx` (`remap`). Do not add hover styles that rely on native
  `:hover` inside `.mac` — use the `.is-hover` class.
- Respect `prefers-reduced-motion` for every new animation.
- Third-party assets must be added to `THIRD_PARTY_NOTICES.md` with a license.

## Acceptance criteria (summary)

See `docs/01-requirements.md` for FR/NFR/US/AC ids. In short: every section
is available in kk/ru/en from every view; the text version works at 320 px
width without horizontal scrolling; the site works over HTTPS with no broken
links or missing assets; `npm run check` passes.

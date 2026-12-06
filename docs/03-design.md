# T3 — Software design and UML

Editable diagram sources (Mermaid): `docs/diagrams/sitemap.mmd`, `sequence-open-file.mmd` (sequence diagram), `components.mmd` (component diagram). They render on GitHub and in https://mermaid.live.

## 0. Visual style (iteration 3)

After the first review the owner chose a different look for the main site: inspired by the layout of thibaut.cool — black background, large serif display headings (EB Garamond, SIL OFL), Inter for body text, a floating section navigation with a green dot on the current section (IntersectionObserver), soft colour glows behind images, white and outlined buttons with arrows. Images are standard colour images (portrait, organisation logos; the KBTU logo is the official file from kbtu.edu.kz). Projects have no decorative icons. All controls in both versions (navigation, language switch, sound, Back, the version switch) share one look: dark translucent glass, 1 px #262626 border, 12 px radius, Inter, green accent for the current item. The classic-Mac 1-bit style belongs only to the 3D view. The 3D view stays the desktop default (the owner briefly tried the text version as the default and then asked to bring the 3D computer back).

**3D / 2D switch.** A small fixed switch at the bottom centre of the screen (radio buttons with a green dot for the current choice) chooses the version: *3D* — the computer on the desk (listed first; the default on desktop), *2D* — the text version. The full names ("3D version", "Text version") are given as tooltips and for screen readers. It replaces the separate "Text version" / "3D version" buttons and is not shown on phones or without WebGL (only the text version is available there).

**Entries** (experience, projects, education) have two columns: the logo (if any) and the facts (organisation, type, period) one per line on the left; the title, description and tags on the right. No bullet characters are used anywhere: lists are separated by thin lines and facts by line breaks or commas.

## 1. Sitemap

See `diagrams/sitemap.mmd`. One content tree, two views:

- **3D view** (desktop default): desk → click the Apple II → boot → Finder window "Portfolio" with *About Me, Work/, Projects/, Education/, Skills, Contact*. Folders contain one file per job, project, certificate list, etc.
- **Text version** (phones, no WebGL, or the "Text version" button): one page with sections *About, Education, Experience, Projects, Achievements & activities, Skills, Contact* and anchor navigation.

Both versions are reachable at any time through the 3D / 2D switch. The language is chosen in the top-right corner of the text version and, in the 3D version, inside the computer: ҚАЗ / РУС / ENG in the menu bar of the classic-Mac screen.

## 2. Low-fidelity wireframes

**Desktop — 3D overview and zoomed-in screen**

```
┌──────────────────────────────────────────────────────────────┐
│ (‹ Back)                     [ҚАЗ|РУС|ENG] [Text version] (🔊)│
│                                                              │
│                 ┌──────────────┐                             │
│                 │  ┌────────┐  │ ┌──────┐                    │
│                 │  │ screen │  │ │ disk │      desk          │
│                 │  └────────┘  │ └──────┘                    │
│                 └──────────────┘                             │
│                  ▤▤▤ keyboard ▤▤▤                            │
└──────────────────────────────────────────────────────────────┘
          click ▼                                  Esc / ‹ ▲
┌──────────────── CRT (curved) ──────────────────────────────┐
│ ▣ Yerdos Yerentalov                                  12:00 │
│ ┌─[≡≡≡ Portfolio ≡≡≡]──────────┐                           │
│ │ 6 items  Almaty               │                          │
│ │ [About] [Work] [Projects]     │   ┌─[≡ About Me ≡]──────┐│
│ │ [Education] [Skills] [Contact]│   │ ┌────┐ Name, role   ││
│ └───────────────────────────────┘   │ │foto│ text…        ││
│                                     └──────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

**Mobile — text version (320–767 px)**

```
┌─────────────────────────┐
│ Name      [ҚАЗ|РУС|ENG] │  ← sticky menu bar
├─────────────────────────┤
│ About Education Exp… →  │  ← horizontally scrollable nav
├─────────────────────────┤
│ ┌─[≡ About me ≡]──────┐ │
│ │      ┌──────┐       │ │
│ │      │ foto │       │ │
│ │      └──────┘       │ │
│ │   Name / role       │ │
│ │   intro …           │ │
│ └─────────────────────┘ │
│ ┌─[≡ Education ≡]─────┐ │
│ │ [KBTU] KBTU, CS     │ │
│ │ subjects …          │ │
│ └─────────────────────┘ │
│  …                      │
│ footer: credits         │
└─────────────────────────┘
```

## 3. Architecture

- **Static single-page application** built with Vite + React + TypeScript. No backend, no database, no user input. Deployed as files to InfinityFree (Apache).
- **Content layer:** `src/content/types.ts` defines one `Content` type; `en.ts`, `ru.ts`, `kk.ts` implement it. Components never contain visible text — they receive it from `useContent()`.
- **Views:** `App.tsx` chooses the 3D view or the text version (URL `?view=`, otherwise width < 768 px or no WebGL → text). The 3D view (`Stage3D.tsx` and everything under `scene/`, `screen/`) is a lazily loaded chunk, so phones never download three.js or the 8 MB of models.
- **3D view:** React Three Fiber scene (desk, Apple II, camera rig with an opening shot). The screen UI is real DOM placed *behind* the canvas (drei `<Html occlude="blending">`), bent onto the curved tube by an SVG `feDisplacementMap` whose map (`public/crt-warp.png`) was computed by ray-casting the model's bezel. Clicks are mapped back through the same map so they hit what the visitor sees.
- **Text version:** semantic HTML (`header`, `nav`, `main`, `section`, `article`, `dl`, `footer`), skip link, headings per section.

## 4. Navigation

- 3D: click/tap the computer → screen; choose the language in the screen's menu bar; double-click folders/files; drag windows by the title bar; keys 1–6 open the main items; Esc or the ‹ button leaves (the computer shuts down).
- Text: floating section navigation with an active-section dot (a horizontal bar on phones), language switcher top right, 3D / 2D switch at the bottom (desktop only).

## 5. Language switching

`src/i18n.ts` keeps the current language in a tiny external store (`useSyncExternalStore`), shared by both React roots (the page and the in-screen UI). Initial language: `?lang=` → `localStorage` → browser language → English. `setLang()` updates the store, `localStorage` and the URL (`history.replaceState`, no reload). `App.tsx` sets `<html lang>`, `document.title` and the meta description. The language buttons carry their own `lang` attribute and full language name for screen readers.

## 6. Storage

No server storage. `localStorage` keys: `portfolio:lang` (kk/ru/en) and `portfolio:sound` (on/off). All content ships in the JS bundle; media in `public/`.

## 7. Design decisions and trade-offs

| Id | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | **Two views of one content source** (3D + text) instead of 3D only | 3D only; text only | + memorable desktop experience, + accessible/mobile version, + SEO; − two UIs to maintain (mitigated: one typed content source, shared `Logo`/content helpers) |
| DD-02 | **Content as typed TypeScript dictionaries**, not JSON files or an i18n library | i18next + JSON; separate HTML pages per language | + compiler catches a missing translation, + no extra dependency, + instant switching without reload; − content edits need a rebuild (acceptable for a personal site) |
| DD-03 | **Real DOM behind the canvas + SVG warp** for the CRT screen | render UI to a texture on the 3D mesh | + selectable text, links and accessibility of real DOM; − native hit-testing ignores the warp, so pointer remapping was added (`MacScreen.tsx`) |
| DD-04 | **Static hosting without a contact form** | PHP form on InfinityFree | + no personal data stored, no spam/abuse surface; − visitors contact via LinkedIn instead of a form |
| DD-05 | **Lazy-load the 3D chunk** | one bundle | + phones load ~90 kB gzip instead of ~400 kB + models; − one extra request before the 3D scene starts (hidden behind the loader) |

## 8. Reuse and licensing

Reused components and assets are listed with owners and licenses in `THIRD_PARTY_NOTICES.md`: React, three.js, React Three Fiber, drei, Vite (MIT); Apple II model (CC BY 4.0); desk model, sounds (CC0); ChicagoFLF font (public domain). Original code is MIT (`LICENSE`).

# Agentic code review — exact prompt (Claude Code, sub-agent, 2026-12-06)

You are reviewing the repository at /Users/yerdos/Documents/portfolio — a personal website (Vite + React + TypeScript, three.js via React Three Fiber) built for a university assignment. Do NOT edit any files; only read and report.

## Requirements to review against (summary of docs/01-requirements.md)
- FR: home intro + language selector; education (KBTU, major, high school); completed subjects; achievements, extracurricular, hobbies; projects; future plans; contact links + privacy statement; switch kk/ru/en from every view; 3D view with clickable computer + text version.
- NFR: responsive (works at 320 px, no horizontal scroll); accessibility (semantic HTML, alt text, keyboard access, focus visible, reduced motion, page language declared); privacy (no phone/address/grades/documents, no tracking); security (static site, HTTPS, no secrets, safe external links); performance (3D code lazy-loaded, phones never download three.js/models); maintainability (all text in src/content/{en,ru,kk}.ts with a shared type; `npm run check`).

## Repository map
- src/App.tsx — picks 3D vs text view (?view=, width < 768, WebGL), sets <html lang>, title, meta
- src/i18n.ts — language store; src/LangSwitch.tsx
- src/content/{types,en,ru,kk}.ts — all content
- src/text/TextSite.tsx + text.css — text version
- src/Stage3D.tsx — lazy three.js canvas + loader
- src/scene/{Scene,Computer}.tsx — 3D scene, CRT glass shader, stencil hover outline, click remap
- src/screen/{MacScreen,finder,icons}.tsx + mac.css + crtWarp.ts — in-screen Finder UI, boot sequence, SVG warp filter, pointer remapping
- src/audio/sound.ts — Web Audio sound bank
- public/.htaccess — InfinityFree config; scripts/check-content.mjs — content checks

## What to report
Review the code against the requirements above, plus security, accessibility and maintainability. For each finding give: an id (R-01…), severity (high/medium/low), file:line, what is wrong, why it matters (which requirement), and a concrete suggested fix. Prioritise real defects over style. Include at least the 10 most important findings if that many exist. Be precise; verify each claim by reading the code.

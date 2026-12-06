# T7 — AI workflow and agentic code review

**Vibe-coding platform / tool:** Claude Code (Anthropic) — CLI agent with file, shell and Chrome-browser tools.
**Model:** Claude Opus 5.5 (`claude-opus-5-5`, shown in the session environment).
**Dates:** 5–6 December 2026.
**Full dialogue:** the appendix of `03_AI_Evidence.pdf` contains the prompts and responses of the session.

## 1. Meaningful exchanges

| # | Phase | Prompt | What the AI produced | Problems found | What I changed / verified |
|---|---|---|---|---|---|
| E-01 | Planning / research | "Find a 3D computer model so that I can show my portfolio on its monitor." | Searched model sites, checked licenses, downloaded a CC0 IBM 5155 model and inspected its mesh to confirm the screen is a separate material | Model style did not match my idea | Asked for a newer, then an Apple II-like computer; chose a CC BY Apple II model from Sketchfab, downloaded it myself (login needed) |
| E-02 | Implementation | "Now make a website with Vite and React Three Fiber. The monitor should show information about me. You can take the information from https://www.linkedin.com/in/yerdos-yerentalov-20875b370/" | Read my LinkedIn profile through my browser, created the Vite + R3F project, compressed the model (114 MB → 7.6 MB), put a terminal UI on the screen, verified it in Chrome | The screen stayed blank in development | Verified the result in the browser; the AI found the cause (React StrictMode double mount) |
| E-03 | Debugging | "Make the theme light. And on the monitor, instead of black and green, use white and grey in the Apple spirit." | Light theme; while testing it found the screen blank again and traced it in drei's source: `<Html>` re-creates its React root when R3F connects events | Earlier StrictMode explanation was incomplete — the real cause was a race | Accepted the fix (stable `portal` container); reloaded 3–4 times to confirm it no longer happens |
| E-04 | Refactoring | "Bring back the old UX. I meant applying only the UI like in the old Macintosh." | Rewrote the in-screen UI back to tabs, keeping only the classic-Mac visual style | The AI had over-interpreted my earlier request (built a full desktop with menus) | Clarified the intent; later asked again for a Finder with files (E-05) |
| E-05 | Implementation (hard problem) | "Add volume (curvature) that follows the monitor's display, so the whole screen is fully inside the display … a straight line that is not distorted according to the display's curvature." | Ray-cast the bezel geometry to measure the exact tube opening, built a Coons-patch warp map (`public/crt-warp.png`), applied it with an SVG filter and remapped pointer events so clicks hit what is drawn | First radial bulge was too weak and content was cropped by the bezel | Verified in Chrome that edge tabs are clickable at their drawn positions; scripts kept in `tools/crt-warp/` |
| E-06 | Testing / requirements | "Do the task. Stop if you need my answer." (with the TSIS #01 PDF) | Gap analysis against the brief; three languages; text version; automated content checks; accessibility script; tests in a 386 px frame | Found two accessibility defects (D-01, D-02) and missing required content | Accepted fixes after re-running the checks; supplied the missing content myself |
| E-07 | Review | Agentic code review prompt — see `docs/ai/review-prompt.md` | Sub-agent review against requirements, security, accessibility, maintainability | — | Each finding verified and accepted / corrected / rejected below |

### Context engineering used

- The agent received the requirements (FR/NFR), the repository map and constraints (no invented facts, privacy rules, three languages) — see `AGENTS.md` and the review prompt — instead of vague prompts.
- For content the agent was pointed at concrete sources (my LinkedIn profile, my post, the certificate) and told to leave fields empty rather than guess.
- For visual work the agent verified every change in a real browser (screenshots, DOM checks) before reporting.

## 2. Agentic code review

Prompt: `docs/ai/review-prompt.md`. Findings and my decisions:

The sub-agent returned 20 findings (R-01 … R-20). I checked every important one against the code and in the browser before deciding.

### Accepted (fixed as suggested)

| Id | Severity | Finding | How I verified it | Fix |
|---|---|---|---|---|
| R-03 | High | Phones in landscape (> 768 px wide) got the 3D view and downloaded three.js + 8 MB of models | Logic in `App.tsx`: only `innerWidth` was checked; iPhone landscape is 844–932 px | Detect handhelds by `(pointer: coarse) and (hover: none)` and screen size |
| R-04 | Medium | Finder icons could not be opened with the keyboard (Enter only selected) | Pressed Enter on a focused icon — nothing opened | Open on `click` with `detail === 0` (keyboard activation); hint mentions keys 1–6 and Enter |
| R-06 | Medium | No error boundary — any 3D failure blanks the page | No ErrorBoundary in `src` | `FallbackToText` boundary + `webglcontextlost` listener switch to the text version |
| R-07 | Medium | `localStorage` access at import time can throw and blank the site | Read `i18n.ts` / `sound.ts` | `src/storage.ts` with `safeGet`/`safeSet` |
| R-08 | Medium | Text version downloaded and decoded all 7 MP3 files | Network list showed the MP3 requests | `sound.init()` called only from the 3D chunk; verified 0 MP3 requests in the text version |
| R-09 | Medium | Camera zoom ignored `prefers-reduced-motion` | `setLookAt(..., true)` always animated | `useReducedMotion()` hook; transitions are instant when reduced motion is on |
| R-11 | Low/Med | English strings hard-coded outside content files ("Starting up", "Close …", logo alts, "Full-Stack") | grep | New `ui.startingUp`, `ui.close()`, `ui.logoAlt()`, `folderInfo.workRole` in kk/ru/en |
| R-12 | Low | Text-version scrolling depended on CSS `:has()` | Read `styles.css` / `text.css` | `App` sets `data-view` on `<html>`; scroll lock only for `[data-view='3d']` |
| R-14 | Low | Privacy text may be inaccurate if the host sets a bot-protection cookie | Cannot be checked before deployment | Privacy statement now mentions a possible technical cookie from the host (kk/ru/en); re-check after launch |
| R-16 | Low | Sound toggle announced its state twice (label + aria-pressed) | Read `App.tsx` | Fixed label "Sound" + `aria-pressed` |
| R-17 | Low | Loader announced every percentage change | `role="status"` on changing text | `role="progressbar"` with `aria-valuenow`; visual text `aria-hidden` |
| R-19 | Low | WebGL probe context never released; pointer cursor stuck after leaving the 3D view | Read code | `WEBGL_lose_context` on the probe; cursor reset on unmount |
| R-02 (part) | High | Stale `dist/`, `.DS_Store` copied into the build | `ls dist` | Clean build (`rm -rf dist`), `.DS_Store` removed, dotfiles denied in `.htaccess` |

### Corrected (accepted with a different fix)

| Id | Finding | Suggested fix | What I did instead and why |
|---|---|---|---|
| R-13 | `.htaccess` hardening: no HSTS, no CSP | Add HSTS and CSP | **CSP added; HSTS deliberately not added.** InfinityFree's free SSL certificate is renewed manually every few months; if it ever lapsed, HSTS would make the site unreachable for returning visitors. Testing the CSP locally (`npm run preview` sends the same header) revealed a real problem: drei's `useGLTF` loaded a WebAssembly meshopt decoder and a Draco decoder from a Google CDN although the models use neither — the decoders are now disabled, which also removes an external dependency |
| R-15 | `check-content.mjs` checks less than it claims | Import the TS content with `tsx`/`vite-node` and compare structurally | Field presence is already enforced by the TypeScript `Content` type (`tsc` fails on a missing field), so a second structural comparison would duplicate it and add a dependency. I fixed the comment, inline empty detection, `fileURLToPath`, and the `/crt-warp.png` check |
| R-05 | The 3D computer could not be opened by keyboard; focus lost on exit | Skip-link-style "Open the computer" button | First implemented as suggested (Tab → Enter → boot → focus on "About Me"). Later the owner asked to remove the button: it appeared with a focus ring whenever focus returned to it after Esc. Keyboard and screen-reader users now reach the **3D / 2D switch** with Tab and use the 2D (text) version, which has the same content and full keyboard support; inside the 3D screen, focus still moves to the first Finder icon after boot |
| R-18 | Fragile coupling (logo order, `ui.items(6)`, `Record` name clash) | Add `logo`/`fileName` fields to content | Renamed `Record` → `RecordItem`, counts now come from the data; logo order kept (documented) because logos are presentation, not content |

### Rejected

| Id | Finding | Reason |
|---|---|---|
| R-20 | NFR-02 "every section ≤ 2 clicks" is not met in the 3D view; open files on single click | Double-click is the authentic Finder interaction that the 3D view recreates, and touch devices already open on a single tap. The requirement is about reaching content quickly, which the text version (one click on a nav anchor) satisfies; NFR-02 was clarified to apply to the text version, and the 3D view is the optional, exploratory one |

### Owner's decisions and data

| Id | Finding | Decision |
|---|---|---|
| R-01 | High school, completed subjects, hobbies, plans missing | Resolved: I supplied the data (Lyceum No. 20 Taldykorgan, 7 subjects, reading and drawing, master's and doctorate); the AI translated it and wrote general course descriptions, which I checked |
| R-10 | CC BY 4.0 credit for the Apple II model not shown in the 3D view | **Rejected as a change, by my decision:** the credit stays only in the 2D (text) version footer and in `THIRD_PARTY_NOTICES.md`. The 2D version is one click away from the 3D view (3D / 2D switch), and CC BY allows attribution "in any reasonable manner based on the medium"; adding text over the 3D scene would clutter it |

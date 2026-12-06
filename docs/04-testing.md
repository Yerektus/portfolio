# T6 — Testing, security and quality

Environment for local runs: macOS, Chrome (desktop 1440×705 and a 386 px wide iframe for the phone layout), `npm run dev` on http://localhost:5173, 6 Dec 2026. Deployed-site runs are repeated on the InfinityFree HTTPS URL after launch (section 4).

## 1. Requirements traceability

| AC | Requirement / story | Test(s) | Local result | Deployed result |
|---|---|---|---|---|
| AC-01 | FR-01, US-01 | T-01, T-02 | Pass | pending |
| AC-02 | FR-10, NFR-01, US-01 | T-08 | Pass | pending |
| AC-03 | FR-02, US-02 | T-04, T-05 | Pass | pending |
| AC-04 | FR-02, US-02 | T-06 | Pass | pending |
| AC-05 | FR-03, FR-04, US-03 | T-07 | Pass | pending |
| AC-06 | FR-03, FR-04, US-03 | T-07 | Pass | pending |
| AC-07 | NFR-03, US-04 | T-10 | Pass after fix D-01 | pending |
| AC-08 | NFR-03, US-04 | T-11 | Pass | pending |
| AC-09 | FR-08, US-05 | T-12 | Pass | pending |
| AC-10 | FR-08, NFR-04, US-05 | T-13 | Pass | pending |
| AC-11 | FR-09, US-06 | T-02, T-03 | Pass | pending |
| AC-12 | FR-09, US-06 | T-03 | Pass | pending |
| AC-13 | FR-11, US-07 | T-14 | Pass | pending |

## 2. Test cases and results

| Id | Area | Steps | Expected | Result (local) |
|---|---|---|---|---|
| T-01 | Navigation, intro | Open `/` on desktop, wait for the opening camera move | Camera descends from above to the desk; sound button and the 3D / 2D switch visible (the language is chosen inside the computer) | Pass |
| T-02 | Navigation, 3D | Hover the computer, click the screen | Silhouette outline on hover; camera zooms in; boot (chime → welcome) → Finder with "Portfolio" and "About Me" | Pass |
| T-03 | Navigation, 3D | In the Finder double-click Work → Dresscode, drag a window, press 3, close a window, press Esc | Folder and file open in windows; drag moves; 3 opens Projects; close box closes; Esc returns and the CRT shuts down | Pass |
| T-04 | Language switching (3D) | Open `/?lang=kk&view=3d`, zoom in, press РУС in the screen's menu bar | Kazakh UI with correct ә ғ қ ң ө ұ ү і; after РУС the open windows re-render in Russian; URL `?lang=ru` | Pass |
| T-05 | Language switching (text) | In the text version press ҚАЗ / РУС / ENG | All nav labels, headings, content, `<html lang>`, title and meta description change | Pass |
| T-06 | Language persistence | Choose РУС, reload `/` without parameters | Site opens in Russian (localStorage) | Pass |
| T-07 | Content completeness | `npm run check:content`; open Education in both views | All lists filled in all three languages | **Fail → fixed**: subjects, interests, plans and high school were empty until the owner supplied them (B-07); now all checks pass (7 subjects, 2 interests, 3 plans, high school in kk/ru/en) |
| T-08 | Responsive layout | Load `/?lang=kk` in a 386 px wide frame | Text version chosen automatically, no horizontal scroll, no 3D / 2D switch, no three.js/model requests | Pass (0 requests to Stage3D/.glb; `scrollWidth = innerWidth`) |
| T-09 | Links | Check every in-page anchor and asset reference | All 7 nav anchors have targets; all 15 referenced assets exist (`check-content`) | Pass |
| T-10 | Accessibility — keyboard | In the text version press Tab, then Enter | "Skip to content" appears and focus moves to `#content` | **Fail → fixed** (D-01): link text was invisible; pass after fix |
| T-11 | Accessibility — semantics | Script: images without alt, unnamed buttons, heading order, landmarks, `lang` | 0 images without alt, 0 unnamed buttons, 1 h1, no heading jumps | **Fail → fixed** (D-02): h1 → h3 jump; pass after fix (heading order 1,2,3,3,3,2…) |
| T-12 | External links | Click LinkedIn / GitHub in Contact (3D) and in the text version | Open in a new tab with `rel="noreferrer"` | Pass (2 external links, both with rel) |
| T-13 | Privacy | Read all three language files and the rendered pages | No phone, address, grades, documents; privacy statement present in kk/ru/en | Pass |
| T-14 | Sound control | Toggle sound off, reload | Sounds silent, button shows "off", choice remembered | Pass |
| T-15 | Error handling / graceful failure | `?view=3d` without WebGL; unknown path; missing sound file | No WebGL → text version; unknown path → `.htaccess` ErrorDocument → site; missing sound is ignored (try/catch in sound bank) | WebGL fallback by code review; 404 fallback pending on host |
| T-16 | Browser compatibility | Open in Chrome, Safari, Firefox | Works in all three; in Firefox the classic scrollbar style falls back to the default scrollbar | Chrome: pass; Safari/Firefox: pending |
| T-17 | Automated build checks | `npm run check` | Typecheck, content checks and build pass | Pass (after B-07 content was added) |
| T-19 | Accessibility — keyboard (3D) | Desktop, 3D view: press Tab, then the arrow keys / Space | Focus reaches the language buttons, sound and the 3D / 2D switch; choosing 2D opens the text version with full keyboard access | Pass (the separate "Open the computer" button was removed at the owner's request, see R-05) |
| T-20 | Security headers / CSP | `npm run preview` (sends the production CSP), open the 3D and text versions, read the console | No CSP violations; models, textures, sounds, warp map load | **Fail → fixed** (D-07): WebAssembly decoder blocked by CSP; pass after disabling unused decoders |
| T-21 | Performance (phones) | Text version: list network resources | 0 requests for three.js chunk, .glb models or .mp3 sounds | Pass (after R-08 fix) |
| T-22 | 3D / 2D switch | In the text version choose 3D, then 2D; switch language in between | 3D opens the computer, 2D returns to the text version; URL `?view=` follows; the switch is absent on phones | **Fail → fixed** (D-09): leaving the 3D view fired `webglcontextlost` (renderer disposed on unmount), which was treated as a 3D failure; pass after fix |
| T-18 | Deployed site | Open the HTTPS URL, repeat T-01…T-14 | Same results over HTTPS; HTTP redirects to HTTPS | pending (after launch) |

## 3. Defects and corrections

| Id | Found by | Defect | Correction | Commit |
|---|---|---|---|---|
| D-01 | T-10 (automated + visual) | Skip link text black on black — `.t-site a` overrode `.t-skip` colour | More specific rule `.t-site .t-skip { color: #fff }` | 49b1679 |
| D-02 | T-11 (script) | Heading jump h1 → h3 in the About section | Hidden page-level h1; name shown as styled text; sections h2/h3 | 49b1679 |
| D-03 | Visual check during development | In-screen UI sometimes blank: drei `<Html>` re-created its React root when R3F connected events | Stable `portal` container for `<Html>` | iteration 1 |
| D-04 | Visual check | 1-px dither turned into moiré after the CRT warp | 2-px checker pattern; flat grey when zoomed out | iteration 1 |
| D-05 | Content check script | Latin "a" inside Cyrillic surname in ru/kk files | Automatic replacement + permanent mixed-script check in `check-content.mjs` | f6bb0f1 |
| D-06 | Content check script | List counter treated `[]` as non-empty | Fixed regex; empty required lists now fail the check | 67a42d3 |

| D-07 | T-20 (CSP in preview) | drei `useGLTF` instantiated a WebAssembly meshopt decoder (blocked by CSP) and would fetch a Draco decoder from a Google CDN | Decoders disabled (`useGLTF(url, false, false)`) — models use neither | cb3f961 |
| D-09 | T-22 | Leaving the 3D view disposed the WebGL renderer, which fires `webglcontextlost` and was treated as a 3D failure | The context-loss handler ignores losses after unmount (`Stage3D.tsx`) | 0050b76 |
| D-08 … D-20 | Agentic review R-03 … R-19 | See `docs/05-ai-workflow.md` | Fixed as listed there | cb3f961 |

Agentic review findings and their resolution: see `docs/05-ai-workflow.md`.

## 4. Manual user testing (with another person)

| Tester | Date | Device / browser | Tasks given | Observations | Changes made |
|---|---|---|---|---|---|
| D. S. (classmate) | 6 Dec 2026 | not recorded | Explore the site freely; look through the sections | The site was rated good overall; the 3D visualisation (the Apple II on the desk and the classic-Mac screen) was liked most | None needed: no problems were reported |
| A. R. (classmate) | 6 Dec 2026 | not recorded | Explore the site freely; look through the sections | Same overall impression: a good site; the 3D visualisation was the favourite part | None needed: no problems were reported |

Testers are recorded by initials to keep their names out of the public repository.

## 5. Security and dependability review

| Topic | Status |
|---|---|
| HTTPS | `.htaccess` redirects HTTP → HTTPS (proxy-safe condition); free SSL on the InfinityFree subdomain — verify after launch |
| Input validation | The site accepts no user input (no forms, no query parameters other than whitelisted `lang` and `view`, which are validated against fixed values) |
| Secret handling | No API keys, tokens or passwords in the code or repository; hosting credentials are never committed or submitted |
| External links | `target="_blank"` with `rel="noreferrer"` (prevents reverse tabnabbing) |
| Headers | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` in `.htaccess` |
| Dependencies | Only build-time and rendering libraries from npm (React, three.js, R3F, drei, Vite); `npm audit` reports 0 vulnerabilities at install |
| Graceful failure | No WebGL → text version; missing sounds ignored; assets 404 → site still usable; reduced motion respected |
| Backup of source | Git repository on GitHub (`Yerektus/portfolio`) + local copy; release tagged `v1.0` at launch |

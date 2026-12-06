# T1 — Requirements baseline and Agile plan

## 1. Target audience and goals

| Audience | Goal on the site |
|---|---|
| Recruiters and hiring managers (Kazakhstan, remote) | Understand in < 1 minute who I am, my stack, experience and how to contact me |
| Teachers and TAs of the Software Engineering course | Find the required content (education, subjects, achievements, plans) and verify the engineering process |
| Enactus / university community, accelerators | See projects, activities and achievements |
| Visitors on phones or with assistive technology | Read the same content without the 3D experience |

**Product goal:** a memorable, truthful personal website that presents my education and work in Kazakh, Russian and English, and works on desktop and mobile.

## 2. Scope, constraints, risks, exclusions

**In scope:** a static website with two views of the same content (3D Apple II + classic-Mac Finder; accessible text version); three languages; contact links; privacy statement; deployment to InfinityFree over HTTPS.

**Constraints**
- Free InfinityFree hosting and subdomain; no paid hosting, domain or AI subscriptions.
- Static files only (no server-side code needed); Apache `.htaccess` available.
- Individual work; deadline 6 December 2026, 23:59.
- Only truthful information; publish only what I am comfortable publishing.

**Risks and mitigations**

| Id | Risk | Mitigation |
|---|---|---|
| RSK-01 | 3D scene is unreadable or heavy on phones | Text version is the default below 768 px; three.js is lazy-loaded |
| RSK-02 | Untranslated or wrong Kazakh/Russian text | Typed content per language (build fails on a missing field); manual review by me |
| RSK-03 | Oversharing personal data | Content classification (docs/02); no phone, address, grades, documents |
| RSK-04 | Copyright of third-party assets | Only CC0 / CC BY / public-domain assets, listed in THIRD_PARTY_NOTICES.md |
| RSK-05 | AI-generated false claims | Every claim traced to LinkedIn or a certificate; fields left empty when unknown |
| RSK-06 | Hosting limits (file size, HTTPS) | Models compressed (Apple II 114 MB → 7.6 MB); HTTPS redirect in .htaccess |

**Exclusions:** authentication and private areas (no private content is published), contact form (links are enough and avoid storing personal data), blog/CMS, analytics.

## 3. Functional requirements

| Id | Requirement |
|---|---|
| FR-01 | The home view shows a short introduction (name, role, city, status) and a clearly visible language selector. |
| FR-02 | The visitor can switch between Kazakh, Russian and English in both versions — in the 3D version inside the computer (menu bar of the screen), in the text version in the top-right corner; the choice is remembered. |
| FR-03 | The site presents education: KBTU, major (Computer Science), study period and previous high school. |
| FR-04 | The site lists completed subjects with short accurate descriptions. |
| FR-05 | The site presents achievements, certificates, extracurricular activities, volunteering and hobbies/interests. |
| FR-06 | The site presents work experience and projects with role, period and description. |
| FR-07 | The site presents future study and career plans. |
| FR-08 | The site provides professional contact links (LinkedIn, GitHub) and a short privacy statement. |
| FR-09 | In the 3D view the visitor can click the computer to zoom into the screen, open folders/files in a Finder-style UI and return with a Back button or Esc. |
| FR-10 | A text version with the same content is available from the 3D view and is shown automatically on phones and without WebGL. |
| FR-11 | Sound effects can be turned on and off; the choice is remembered. |

## 4. Non-functional requirements

| Id | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | The text version works from 320 px to desktop widths without horizontal scrolling. |
| NFR-02 | Usability | In the text version every section is reachable with one click/tap from the navigation; the 3D view is an optional exploratory view with hover feedback (outline) on the computer and keyboard access. |
| NFR-03 | Accessibility | Semantic HTML (header/nav/main/section/footer, headings), `lang` set per language, alt text on images, keyboard access with visible focus, skip link, `prefers-reduced-motion` respected. |
| NFR-04 | Privacy | No phone number, home address, grades, documents, analytics or tracking; only language and sound preferences are stored (localStorage). |
| NFR-05 | Security | HTTPS only; no secrets in the repository; external links use `rel="noreferrer"`; security headers in `.htaccess`; no user input is processed. |
| NFR-06 | Performance | Phones do not download three.js or 3D models; the main JS bundle stays under ~300 kB (≈ 90 kB gzip). |
| NFR-07 | Maintainability | All visible text lives in `src/content/{kk,ru,en}.ts` with one shared type; `npm run check` (typecheck, content checks, build) passes before each commit. |
| NFR-08 | Compatibility | Works in current Chrome, Safari and Firefox; UTF-8 everywhere; Kazakh letters (ә ғ қ ң ө ұ ү һ і) render correctly. |

## 5. User stories and acceptance criteria

**US-01** As a recruiter, I want to see who Yerdos is right away, so that I can decide whether to read further.
- **AC-01** Given I open the site on a desktop, When the page has loaded, Then I see the computer and, after one click, the "About Me" window with name, role, city, status and introduction.
- **AC-02** Given I open the site on a phone, When the page has loaded, Then I see the text version with the portrait, name, role and introduction without zooming.

**US-02** As a Kazakh-speaking visitor, I want to read the site in Kazakh, so that I understand everything in my language.
- **AC-03** Given the text version or the computer's screen in the 3D version, When I press "ҚАЗ", Then all navigation labels, buttons, headings and content switch to Kazakh and `<html lang="kk">` is set.
- **AC-04** Given I chose a language before, When I open the site again, Then it opens in that language.

**US-03** As a teacher, I want to find education, subjects and plans, so that I can check the required content.
- **AC-05** Given the text version, When I open the "Education" section, Then I see KBTU, the major, the period, the high school and the list of completed subjects.
- **AC-06** Given the 3D view, When I open the "Education" folder, Then it contains files for KBTU, high school, subjects, certificates, honors and volunteering.

**US-04** As a visitor using a keyboard or screen reader, I want accessible content, so that I can use the site without a mouse or 3D.
- **AC-07** Given the text version, When I press Tab first, Then a "Skip to content" link appears and moves focus to the main content.
- **AC-08** Given any image, When it is read by assistive technology, Then it has a meaningful alt text.

**US-05** As a recruiter, I want to contact Yerdos professionally, so that I can offer an interview.
- **AC-09** Given the Contact window or section, When I click LinkedIn or GitHub, Then the profile opens in a new tab.
- **AC-10** Given the Contact section, When I read it, Then I see a privacy statement and no phone number or address.

**US-06** As a desktop visitor, I want an engaging interactive experience, so that the portfolio is memorable.
- **AC-11** Given the 3D view, When I hover the computer, Then an outline appears; When I click it, Then the camera zooms into the screen and the computer boots.
- **AC-12** Given the zoomed-in screen, When I press Esc or the Back button, Then the camera returns and the computer shuts down.

**US-07** As a visitor in a quiet place, I want to turn sound off, so that the site does not disturb others.
- **AC-13** Given the 3D view, When I press the sound button, Then all sounds stop and the choice is remembered on reload.

## 6. Prioritised backlog

| Id | Item | Linked | Priority | Iteration | Status |
|---|---|---|---|---|---|
| B-01 | 3D scene: Apple II on a desk, click to zoom, Back/Esc | FR-09, US-06 | Must | 1 | Done |
| B-02 | Finder UI on the CRT screen with files and folders | FR-09 | Must | 1 | Done |
| B-03 | Content from LinkedIn: experience, projects, certificates, honors, volunteering | FR-05, FR-06 | Must | 1 | Done |
| B-04 | Three languages with a shared content type and switcher on every view | FR-02, US-02 | Must | 2 | Done |
| B-05 | Text version (mobile, no WebGL, accessibility) | FR-10, NFR-01, NFR-03 | Must | 2 | Done |
| B-06 | Privacy statement, credits, licenses | FR-08, NFR-04 | Must | 2 | Done |
| B-07 | High school, completed subjects, hobbies, future plans | FR-03, FR-04, FR-05, FR-07 | Must | 3 | Done (data from the owner, translated to kk/ru/en) |
| B-08 | Lazy-load three.js; .htaccess (HTTPS, MIME, headers) | NFR-05, NFR-06 | Should | 2 | Done |
| B-09 | Automated checks (`npm run check`) | NFR-07 | Should | 2 | Done |
| B-10 | Agentic code review and fixes | T7 | Must | 2 | Done (see docs/05) |
| B-11 | Deploy to InfinityFree, test the public URL | T8 | Must | 3 | To do |
| B-12 | Manual test with another person | T6 | Must | 3 | Done (2 classmates, 6 Dec 2026, see docs/04 §4) |
| B-13 | Sounds, CRT boot/shutdown animations, opening camera move | US-06, FR-11 | Could | 1 | Done |

## 7. Iterations

**Iteration 1 — prototype (5–6 Dec 2026).** Built with Claude Code before the formal requirements were written: 3D model search and optimisation, scene, Finder UI, CRT warp, sounds, content from LinkedIn. *Honest note:* in this iteration code came before the requirements baseline; the baseline above was written at the start of iteration 2 and the prototype was checked against it.

**Iteration 2 — requirements-driven (6 Dec 2026).** Gaps found against the brief: only English, unusable on phones, weak accessibility, missing required content, no repository docs. Added three languages, the text version, privacy statement, licenses, automated checks, documentation, agentic review.

**Iteration 3 — launch.** Fill the remaining content (B-07), deploy (B-11), test the public URL and with another person (B-12), tag the release.

## 8. Teacher supervision checkpoints

| Checkpoint | Date | What the teacher said | What changed |
|---|---|---|---|
| #01 Requirements approval | | | |
| #02 Design approval | | | |
| #03 Prototype review | | | |
| #04 Quality review | | | |
| #05 Launch review | | | |

*(Filled in by the student only for checkpoints that actually took place.)*

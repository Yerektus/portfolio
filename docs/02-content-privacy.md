# T2 — Content, privacy and ethical review

## 1. Content inventory

All text exists in three files with the same structure (`src/content/kk.ts`, `ru.ts`, `en.ts`); TypeScript fails the build if a field is missing in any language, and `npm run check` fails on empty required lists or placeholder text.

| Content block | kk | ru | en | Source of truth |
|---|---|---|---|---|
| Name, role, city, work status | ✓ | ✓ | ✓ | LinkedIn profile (own) |
| Introduction, About | ✓ | ✓ | ✓ | LinkedIn "About" (own text) |
| My story, approach | ✓ | ✓ | ✓ | My LinkedIn post about the patent MVP (own text, translated) |
| Experience (4 roles) | ✓ | ✓ | ✓ | LinkedIn Experience + Volunteering |
| Projects (4) | ✓ | ✓ | ✓ | LinkedIn Projects + own post |
| Education: KBTU, major, period, activities | ✓ | ✓ | ✓ | LinkedIn Education |
| High school | pending | pending | pending | to be provided by me |
| Completed subjects | pending | pending | pending | to be provided by me |
| Hobbies / interests, future plans | pending | pending | pending | to be provided by me |
| Certificates (2) | ✓ | ✓ | ✓ | LinkedIn Licenses & certifications; Enactus certificate text |
| Honors (3), volunteering (2) | ✓ | ✓ | ✓ | LinkedIn |
| Skills and where used | ✓ | ✓ | ✓ | LinkedIn Skills (associations) + About "Tech stack" |
| Contact links, privacy statement | ✓ | ✓ | ✓ | own |
| UI labels, buttons, headings, page title and description | ✓ | ✓ | ✓ | own |
| Error/validation messages | n/a | n/a | n/a | the site has no forms or user input |

### Images, media and other external items

| Item | Owner | Permission / license | Used where |
|---|---|---|---|
| Portrait (`public/img/portrait.png`) | Yerdos Yerentalov (me) | own photo | About, text version |
| Logos: Terricon Valley, Impact Admissions, Enactus Kazakhstan, KBTU | the organisations | trademarks, shown only to identify my own roles (nominative use), converted to 1-bit | experience and education documents |
| 3D model "Apple II Computer" | dark_igorek (Sketchfab) | CC BY 4.0 — credit in footer of the text version and THIRD_PARTY_NOTICES.md | 3D view |
| 3D model "Metal Office Desk" | Ulan Cabanilla (Poly Haven) | CC0 | 3D view |
| Font ChicagoFLF | Robin Casady | public domain | headings |
| Sounds (7 files) | Freesound authors, Kenney | CC0 | 3D view |
| Icons, startup picture, CRT warp map | me (drawn/generated in code) | MIT | 3D view |

Not used on purpose: the volunteering group photo with children (other people, minors — no permission), certificate images (contain signatures and other people's names), Apple's startup chime and "Happy Mac" icon (Apple's copyright/trademark — replaced by an original picture and a CC0 chime).

## 2. Classification of personal details

| Detail | Class | Reason |
|---|---|---|
| Full name, photo | Public | Needed for a personal site; already public on LinkedIn |
| City (Almaty), open-to-work status | Public | Relevant for recruiters; no exact address |
| University, major, study period | Public | Required by the brief |
| Previous high school | Public (name and city only) | Required by the brief; no class, teachers or documents |
| Work experience, projects, certificates (titles only) | Public | Professional information |
| LinkedIn and GitHub links | Public | Professional contact method |
| Email address | Omitted | Not needed: LinkedIn is the contact method; avoids spam |
| Phone number, home address, date of birth, IIN/ID numbers | Omitted | Private identifiers — forbidden by the brief |
| Grades, transcripts, diplomas, certificate scans | Omitted | Forbidden by the brief; also contain other people's signatures |
| Photos of other people | Omitted | No permission |

## 3. Privacy and ethical risk assessment

| Risk | Assessment | Measures |
|---|---|---|
| **Oversharing** | Medium: a portfolio invites publishing too much | Only professional data; classification above; no contact form, so no personal data is collected |
| **Copyright** | Medium: 3D models, fonts, sounds and logos come from others | Only CC0 / CC BY / public-domain assets; every item has an owner and license in THIRD_PARTY_NOTICES.md; CC BY credit visible in the text-version footer |
| **False claims** | High with AI-generated text | Every statement is traced to LinkedIn, my own post or a certificate. AI was told not to invent; fields are left empty instead of guessed. Formulations inferred from data (e.g. "grew from Software Developer to Head of Development") were reviewed by me |
| **Bias in generated text** | Low–medium: AI tends to inflate achievements and use stock phrases | Neutral wording, no superlatives or metrics that are not in the source; translations reviewed by me |
| **Account security** | Medium: GitHub, InfinityFree, LinkedIn accounts | Use unique passwords and two-factor authentication on these accounts; the repository contains no secrets (static site, no API keys); InfinityFree/FTP passwords are never committed or submitted |
| **Tracking** | Low | No analytics or cookies; only `localStorage` for language and sound |

## 4. Contact method

LinkedIn (messages) and GitHub are the only contact methods. They do not expose an email address or phone number, and both platforms let me block unwanted contacts.

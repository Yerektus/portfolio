# T8 — Deployment, launch evidence and reflection

## 1. Deployment steps (InfinityFree)

1. Create a free account at https://www.infinityfree.com (no payment, no custom domain).
2. *Create account* → choose a **free subdomain** (e.g. `yerdos.freedev.app` or another free InfinityFree domain).
3. In the control panel open **SSL Certificates** → request the free certificate for the subdomain and wait until it is active.
4. Locally: `npm run check` (must pass) → `dist/` is produced.
5. Open **Online File Manager** (or FTP with FileZilla, credentials from the panel — never commit them) → go to `htdocs/` → delete the default `index2.html` → upload **the contents** of `dist/` including `.htaccess`, `assets/`, `models/`, `sounds/`, `img/`, `crt-warp.png`.
6. Open `https://<subdomain>/` and run T-18 (all tests from `docs/04-testing.md` on the public URL), plus:
   - `http://` redirects to `https://`
   - `?lang=kk|ru|en` and the language buttons work; Kazakh letters render
   - phone layout (real phone)
   - `/models/apple_ii.glb` and `/sounds/chime.mp3` load (Network tab, no 404)
7. `git tag -a v1.0 -m "TSIS #01 release"` → `git push --tags`.

**Hosting limitations to note:** InfinityFree limits single files to 10 MB (largest file here: `apple_ii.glb`, 7.6 MB), may be slower for the first request, and applies its own browser check on first visit.

## 2. Launch record

| Item | Value |
|---|---|
| Public URL (HTTPS) | |
| Final commit | |
| Release tag | v1.0 |
| Launch date | |
| Screenshots | desktop 3D, zoomed-in Finder, text version kk/ru/en, phone |
| Hosting limitations observed | |

## 3. Reflection (400–600 words)

*554 words.*

I wanted to build a personal website that felt memorable without sacrificing practicality: a 3D Apple II sitting on a desk that boots into a classic Mac Finder showcasing my portfolio, paired with a clean 2D fallback containing the exact same content for mobile devices and screen readers—all available in Kazakh, Russian, and English. The final product is a static Vite + React application supporting both modes, hosted on a free InfinityFree subdomain.

My biggest engineering takeaway was how much easier development becomes once you establish a clear baseline. Because I jumped straight into prototyping before defining requirements, comparing that early build against the actual brief exposed major blind spots: it was English-only, broken on mobile, lacked proper accessibility, and missed required content. From that point on, I tied every update to a specific requirement and an automated test. Those tests caught subtle bugs I never would have spotted manually—including an invisible "Skip to content" link, a skipped heading level from h1 to h3, a WebAssembly decoder blocked by my own Content Security Policy, and a state bug that misidentified exiting the 3D scene as a WebGL crash. Running npm run check also saved me from deploying an incomplete site before I had filled in my school, subjects, and future plans.

Collaborating with an AI agent (Claude Code) completely shifted how I allocated my time. It excelled at deep technical tasks and research, such as sourcing a properly licensed 3D model, shrinking it from 114 MB down to 7.6 MB, and mapping the interactive UI onto curved CRT glass without breaking pointer accuracy. Where it struggled was grasping nuance and intent. Asking it to "bring back the old UX" caused it to reconstruct an entire desktop environment instead of just reapplying the retro Macintosh aesthetic, while requesting a "Human / Machine" toggle resulted in a raw Markdown view rather than a switcher between the 3D and 2D layouts. That taught me to specify exact outcomes and verify every single change in the browser myself. I also treated its code reviews critically: I implemented most suggestions, adjusted three (such as enforcing a Content Security Policy while omitting HSTS in case the free SSL certificate expires), and overruled one to preserve double-clicking in Finder for authenticity. Meanwhile, personal details stayed strictly in my hands—the AI deliberately left placeholders blank rather than hallucinating data, and I filled in the real information.

The toughest design challenge was striking the right balance between an immersive 3D scene, fast load times, and accessibility. I solved this by defaulting to 3D on desktop, serving the 2D version on phones, and lazy-loading Three.js alongside the 3D assets only when a user actually enters the 3D view. Deployment brought its own surprise: even though my hosting account was live, the fresh subdomain remained unreachable due to DNS propagation delays—a clear reminder to set up hosting early rather than waiting until the final day. Two classmates tested the site. Both found it good overall and liked the 3D visualisation most; they did not report any problems, so no changes were needed.

Looking back, I would draft the requirements before writing any code, get feedback from real users much sooner, and deploy on day one. Moving forward, I plan to pull in my GitHub projects with screenshots and refine the 3D experience for tablet screens.

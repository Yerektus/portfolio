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

*Written by the student in their own words.*

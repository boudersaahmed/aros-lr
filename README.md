# AROS literature reviews

A phone app (PWA) for running literature-review articles aimed at high-tier journals, with Claude and ChatGPT working from the same shared Google Drive (AROS Research System).

- **This repository holds the app's code.** The research data is in `data.enc.json`, encrypted (AES-GCM-256, key from PBKDF2-SHA256). Only the owner's key opens it; the key is never stored here.
- **Claude** rebuilds `data.enc.json` from the AROS Drive folder every day. The app's **Update** button pulls the newest copy.

| File | What it is |
| --- | --- |
| `index.html` | The whole app: styles, screens and logic, no build step |
| `data.enc.json` | Encrypted data: stages, review question, sources, sync log, decisions |
| `manifest.webmanifest`, `icons/` | Lets the phone install it ("Install app" / "Add to Home screen") |
| `sw.js` | Opens the app offline; the data file is always fetched fresh |

Stack: vanilla HTML, CSS and JavaScript. Fonts: Newsreader, Source Sans 3, Noto Naskh Arabic, IBM Plex Sans Arabic (Google Fonts). Icons: Phosphor duotone (MIT). Hosting: GitHub Pages.

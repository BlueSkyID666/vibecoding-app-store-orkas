---
name: submit-app
description: Submit a web app or game to the vibe app store by adding an entry to data/apps.json, saving a preview image, and opening a PR. Use when submitting a hosted URL or a local demos/ HTML app.
---

Submit one web app or game to `pengqianhan/vibecoding-app-store` via a clean pull request (full review rules live in `SUBMISSION.md`).

## Steps

1. **Gather inputs.** Confirm with the developer: `title`, `url` (a live playable HTTPS URL, or a local single-file HTML), `category` (`game` | `world` | `app`), one-sentence `description`, `controls`, `author` (GitHub handle), `prompt` (short vibecoding prompt or tagline), and an optional `repoUrl`.
   - For a GitHub open-source project, confirm it is deployed to a live URL (e.g. GitHub Pages `*.github.io`, Cloudflare Pages, or Vercel) and put the live site in `url` and the repository link in `repoUrl`.
   - For a local single-file app, copy the self-contained HTML into `demos/<id>.html` and set `url` to `./demos/<id>.html`.
   - *Done when*: every required field is known and `url` resolves (HTTP 200 for a live non-`github.com` URL, or file exists under `demos/`).

2. **Add a preview image.** Capture a real 16:10 (e.g. `1280x800`) screenshot of the live page and save it at `assets/previews/<id>.png` (or `.jpg` / `.webp`, <= 1.5 MB). If no browser tool is available, ask the developer for a screenshot.
   - *Done when*: `assets/previews/<id>.<ext>` exists on disk, is non-empty, and is <= 1.5 MB.

3. **Append the manifest entry.** Read `data/apps.json` to inspect existing entries and find the highest `slot`. Append one object at the end of the array following the rules below.
   - *Done when*: `data/apps.json` parses as valid JSON, `id` is unique, and `slot` increments the previous maximum by 1 (zero-padded to 2 digits, e.g. `"06"`).

4. **Verify locally.** Serve the repo root over HTTP (e.g. `python -m http.server 4173`) and confirm the new card renders with its preview image, filters under its `category`, and launches cleanly when clicked.
   - *Done when*: JSON parses cleanly, the card and preview image load with HTTP 200, and the stage opens without errors.

5. **Open the pull request.** Create branch `add-<id>`, commit only `data/apps.json`, `assets/previews/<id>.<ext>`, and optional `demos/<id>.html`, push, and open a PR against `main` titled `Add <title>` filling out the PR checklist.
   - *Done when*: PR URL is returned to the developer and the automated review check passes.

## Manifest rules (`data/apps.json`)

Read `data/apps.json` as the source of truth for field formatting. Apply these conventions:

- **`id`**: lowercase kebab-case slug, unique across `data/apps.json` (used for filenames and branch name).
- **`slot`**: next sequential 2-digit string (`"06"`, `"07"`, ...).
- **`featured`**: set to `false` (maintainers curate the top deck slots).
- **`category` & `categoryLabel`**: pick one valid `category` (`"game"`, `"world"`, or `"app"`) and a concise label (`"3D 游戏"`, `"游戏"`, `"3D 世界"`, `"AI 应用"`, `"效率工具"`).
- **`shortTitle`**: <= 14 characters for the compact OLED display.
- **`image`**: relative path `"./assets/previews/<id>.<ext>"`.
- **`avatar`**: omit unless adding your own asset under `assets/`.

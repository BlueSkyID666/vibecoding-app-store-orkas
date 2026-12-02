# Submission & Review Guidelines

To keep every listing in the **vibe** app store genuine and easy to explore, all Pull Request submissions go through **automated CI checks** followed by a **quick maintainer review**.

## 1. Eligibility & Rules

1. **Live web apps recommended; downloadable clients also welcome**
   - **Recommended:** Web apps and games that run directly in the browser (`https://...` or a self-contained `./demos/<id>.html` file in this repo), ideally playable or previewable without requiring sign-in.
   - **Also welcome:** Local-first desktop apps, native clients, or browser extensions (like `JobSquirrel`), as long as they provide a dedicated live landing/download page as `url`.
   - **GitHub open-source projects:** Enable **GitHub Pages** (or deploy to Cloudflare Pages, Vercel, Netlify, etc.) first. Put the live site or product landing/download page in `url`, and put the repository link in `repoUrl`. Do not submit a raw `https://github.com/...` repository page as `url`.

2. **Real preview screenshot**
   - Include a real **16:10** screenshot of the live page at `assets/previews/<id>.png` (or `.jpg` / `.webp`, `<= 1.5 MB`; `1280×800` recommended).
   - The preview must match the actual site. Blank images, placeholders, or unrelated cover art will not be accepted.

3. **Safety, originality & PR scope**
   - Submit only your own vibecoded work (or work you are authorized to submit).
   - No malicious scripts, crypto miners, deceptive redirects, or illegal/NSFW content.
   - Submission PRs may **only** add or modify `data/apps.json`, `assets/previews/*`, and optionally `demos/*`. Do not modify store core files (`index.html`, `styles/`, `scripts/`).

4. **Featured slots**
   - Set `"featured": false` for new submissions. Maintainers curate the top Vibe Deck slots periodically.

## 2. Review Process

1. **Open a PR:** Submit a Pull Request to `main` manually or with any coding agent using the `submit-app` skill.
2. **Automated checks (CI):** GitHub Actions verifies the modified file scope, `data/apps.json` schema and uniqueness, preview image existence and size (`<= 1.5 MB`), non-`github.com` live `url`, and HTTP 200 reachability.
3. **Maintainer review:** Once CI passes, a maintainer opens the live URL, checks that the preview matches the site, and merges the PR to publish it.

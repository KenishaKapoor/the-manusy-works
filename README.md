# The Manushy Works — website

Static website for **The Manushy Works**, a stationery & gift shop in Dwarka Sector 6, New Delhi.
Built with plain HTML + CSS + vanilla JavaScript — no framework, no build step.

## Pages

| File | What it is |
|---|---|
| `docs/index.html` | Home — who we are, quick facts, where to go next |
| `docs/shop.html` | Shop — handmade cards, rhinestone envelopes, crafts |
| `docs/projects.html` | Custom project files, holiday homework, lab manuals |
| `docs/pricing.html` | Honest pricing for files, envelopes & cards |
| `docs/reviews.html` | Real customer chat screenshots |
| `docs/faq.html` | Accordion FAQ |

All pages share the header, the contact column, the "Side A" ending and the footer.

## Viewing it locally

Open `docs/index.html` in any browser, or serve the folder:

```bash
python3 -m http.server 8000 --directory docs
# then open http://localhost:8000
```

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Repo **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch**. Branch: `main`, folder: **`/docs`**. Save.
4. The site goes live at `https://<username>.github.io/<repo>/`.

Everything in the site uses relative paths, so it works from a project pages URL
without any changes. `docs/.nojekyll` is included so GitHub serves the files as-is.

## Editing the pages

The HTML files are generated so the shared header / contact block / ending / footer
stay identical on every page. Edit `scripts/build-pages.mjs`, then regenerate:

```bash
node scripts/build-pages.mjs
```

Styles live in `docs/styles.css`, behaviour in `docs/script.js`.
Product photos and review screenshots are in `docs/images/` — don't edit or crop them.

## Accessibility & motion

- Semantic HTML, skip link, visible focus states, alt text on every image.
- Full keyboard support: menu (`Escape` closes), FAQ accordion (one panel open at a time).
- Everything animated (splash, marquee, scroll reveals, typewriter) is turned off
  automatically under `prefers-reduced-motion`.

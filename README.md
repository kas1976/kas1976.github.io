# kas1976.github.io

Kevin Steed's AI portfolio: what I have built with AI in the last twelve months and how I keep it honest.

**Live:** https://kas1976.github.io · **Two-page PDF:** https://kas1976.github.io/kevin-steed-ai-portfolio.pdf

## How it works

- `content.mjs` holds every word on the page.
- `node build.mjs` writes `docs/index.html` (Node 22+, no packages).
- `docs/styles.css` gives the screen layout and an A4 print layout that prints to exactly two pages.
- GitHub Pages serves `docs/` from `main`.

## Updating

1. Edit `content.mjs` and set `meta.updated`.
2. Run `node build.mjs`.
3. Print the page to PDF (A4, backgrounds on) and save it as `docs/kevin-steed-ai-portfolio.pdf`.
4. Commit and push.

Every figure must already be public or be a count taken from the code itself. Images have their metadata stripped.

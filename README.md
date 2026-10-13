# yapr-site

Feature website for [yapr](https://github.com/alexander213213/yapr): landing + manual + security. Hand-written static HTML/CSS/JS — no build step.

## Develop

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy (Vercel)

1. Push to GitHub (`alexander213213/yapr-site`).
2. Vercel → Add New Project → import the repo. No build command, output directory is the repo root.
3. `main` auto-deploys; PRs get preview URLs.

Custom domain later: Vercel project → Settings → Domains. (The relay's own domain/LE cutover is independent.)

## Content rules

- `yapr` README stays canonical for app behavior. When it changes, port the delta to `manual.html` (release checklist).
- Theme palettes in `theme.js` mirror `yapr/src/themes.ts`. When a theme is added there, add it here (name + six role hexes).
- Screenshots: real TUI captures go next to the pages and are framed by `.term` CSS. Replace/augment the CSS mock on `index.html` when captures land.

# Tasbeeh Mamdouh, portfolio

Live at https://tasbeehmamdouh.github.io

Plain HTML, CSS and JavaScript. Vite is only used to run it locally and to bundle it. There is no framework.

## Where things are

| What | Where |
|---|---|
| Home page | `index.html` |
| Case studies | `work/<project>/index.html` |
| Navigation, contact section, lettering | `partials/` |
| Styles | `src/css/` (one file per area) |
| Stretching letters | `src/js/stretch.js` |
| Tools index | `partials/tools.html` |
| Project pictures | `public/work/` |
| CV | `public/cv/Tasbeeh_Mamdouh_CV.pdf` |

`<!-- @include nav -->` in a page is replaced with `partials/nav.html` when the site is built.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run deploy
```

This builds the site and publishes the `dist` folder to the `gh-pages` branch, which GitHub Pages serves.

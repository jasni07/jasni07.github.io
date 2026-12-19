# Jasmine Ni: Portfolio

A personal portfolio styled as a custom browser window. Built with React, TypeScript, Vite and plain CSS.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173).

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally |

## Make it yours

| What | Where |
| --- | --- |
| Name, email, LinkedIn, tagline, all projects, experience, classes | `src/data/content.ts` |
| Colors and fonts | `src/styles/variables.css` |
| Tabs (names, icons, order) | `src/data/sections.ts` |
| Résumé | Put `resume.pdf` in `public/` |
| Portrait | Put `portrait.jpg` in `public/`, then set `portrait: './portrait.jpg'` in `content.ts` |

Search the project for `TODO` and `YOUR-` to find every placeholder.

## Deploy to GitHub Pages (jasni07.github.io)

This repo includes a GitHub Actions workflow that builds and deploys automatically.

1. Push all of these files to your `jasni07.github.io` repository (replace the old `index.html`).
2. On GitHub, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` now rebuilds the site. Watch progress in the **Actions** tab.

Direct links work with a hash, for example `https://jasni07.github.io/#/projects`.

## Project structure

```
src/
  App.tsx                    page switching + refresh
  main.tsx                   entry point
  data/
    content.ts               ← all your text lives here
    sections.ts              tab list
  hooks/
    useSectionHistory.ts     back/forward history + URL syncing
  components/
    browser/                 window frame, tabs, toolbar, bookmarks
    ui/                      cards, tags, timeline, headers
    icons/BrandIcons.tsx     GitHub + LinkedIn logos
  sections/                  Home, Projects, Experience, Education, Contact
  styles/
    variables.css            ← palette
    global.css               page background + base styles
    browser.css              browser chrome
    sections.css             portfolio content
```

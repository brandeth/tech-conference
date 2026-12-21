# DEVHORIZON 2026 — Tech Conference Site

A multi-page website for a fictional developer conference, **DEVHORIZON 2026**, built with Nuxt 4, Vue 3 and Tailwind CSS v4. It is my solution to the [Build a multi-page tech conference site](https://www.frontendmentor.io/challenges/tech-conference-site) challenge on [Frontend Mentor](https://www.frontendmentor.io). It has a landing page, a filterable three-day schedule, a speakers directory with profile dialogs, and a design-system page that shows the components in isolation.

## Features

- **Landing page:** hero with a keynote panel, conference tracks, featured speakers and schedule highlights.
- **Schedule (`/schedule`):** filter sessions by day (Day 01–03) and track (Frontend, Performance, A11y, Tooling), and toggle "My schedule" to see only bookmarked sessions. Session cards expand to show details.
- **Deep-linkable filters:** the day and track filters read from the URL, so `/schedule?day=day-02&track=a11y` opens already filtered. The track cards on the landing page link this way.
- **Speakers (`/speakers`):** a grid of speaker cards. Selecting one opens a dialog with the speaker's bio and talk.
- **Design system (`/design-system`):** the buttons, cards, hero layouts and controls, shown with their variants and states.
- **Responsive and accessible:** layouts for mobile, tablet and desktop; visible focus states, ARIA labels and live regions, and route announcements.

## Tech stack

| | |
|---|---|
| Framework | [Nuxt 4](https://nuxt.com) (Vue 3, Vue Router) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite`, plus scoped component CSS |
| Language | TypeScript |
| Fonts | Chakra Petch and JetBrains Mono (Google Fonts) |

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

The dev server runs at **http://127.0.0.1:3000**. The port is strict, so if 3000 is taken the server stops with an error instead of switching to another port.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server on `127.0.0.1:3000` |
| `npm run build` | Build for production (server output in `.output/`) |
| `npm run generate` | Pre-render a fully static site |
| `npm run preview` | Preview the production build locally |

## Project structure

```
app/
├── app.vue              # App shell: page outlet, footer, route announcer
├── assets/
│   ├── css/main.css     # Design tokens (@theme) and text-preset utilities
│   └── images/          # Logo, icons and speaker avatars (.webp)
├── components/          # Auto-imported Vue components
├── data/speakers.ts     # Speaker data and the Speaker type
└── pages/               # File-based routes
    ├── index.vue          # /
    ├── schedule.vue       # /schedule
    ├── speakers.vue       # /speakers
    └── design-system.vue  # /design-system
public/                  # Favicon, robots.txt
nuxt.config.ts
```

## Design tokens

The colors and fonts are defined as Tailwind v4 theme variables in [`app/assets/css/main.css`](app/assets/css/main.css), so they work both as utilities and as CSS variables:

```css
--color-brand-neutral-900: #00151D;  /* page background */
--color-brand-green-200:   #D1FF66;  /* accent */
```

Typography uses named presets (`text-preset-1` to `text-preset-7`, with `-mobile` and weight variants) instead of one-off font sizes. Use the existing tokens and presets when adding UI, and check the result on `/design-system`.

## Content

- **Speakers** live in [`app/data/speakers.ts`](app/data/speakers.ts). To add one, put an avatar in `app/assets/images/`, import it at the top of the file, and add an entry that matches the `Speaker` type.
- **Schedule sessions** are defined in [`app/pages/schedule.vue`](app/pages/schedule.vue). Bookmarks ("My schedule") are part of this sample data and are not saved between visits.

All names, companies and talks are fictional and come from the Frontend Mentor challenge materials.

## Development notes

`nuxt.config.ts` includes a small dev-only Vite plugin (`vite-vue-style-block-cache-guard`) that sends `Cache-Control: no-store` and `Vary: Accept` on Vue `<style>` block requests. It stops the browser from serving stale component styles during hot reload. It has no effect on production builds.

## Deployment

`npm run generate` produces a static site in `.output/public` that any static host can serve (Netlify, Vercel, GitHub Pages, Cloudflare Pages). For server rendering, deploy the output of `npm run build`. See the [Nuxt deployment docs](https://nuxt.com/docs/getting-started/deployment).

## Acknowledgments

The design, content and assets for this project come from the [Build a multi-page tech conference site](https://www.frontendmentor.io/challenges/tech-conference-site) challenge by [Frontend Mentor](https://www.frontendmentor.io). Frontend Mentor challenges help you improve your coding skills by building realistic projects. The implementation in this repository is my own.

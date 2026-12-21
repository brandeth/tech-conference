# DEVHORIZON 2026 — Tech Conference Site

A multi-page website for a fictional developer conference, **DEVHORIZON 2026**, built with Nuxt 4, Vue 3 and Tailwind CSS v4. It is my solution to the [Build a multi-page tech conference site](https://www.frontendmentor.io/challenges/tech-conference-site) challenge on [Frontend Mentor](https://www.frontendmentor.io). It has a landing page, a filterable three-day schedule, a speakers directory with profile dialogs, and a design-system page that shows the components in isolation.

- **Live site:** _TODO: add deployed URL_
- **Challenge:** [Frontend Mentor: Build a multi-page tech conference site](https://www.frontendmentor.io/challenges/tech-conference-site)

![DEVHORIZON 2026 home page at desktop width](docs/screenshot.jpg)

## Features

- **Landing page:** hero with a keynote panel, conference tracks, featured speakers and schedule highlights.
- **Schedule (`/schedule`):** filter sessions by day (Day 01–03) and track (Frontend, Performance, A11y, Tooling), and toggle "My schedule" to see only the talks you've saved. Session cards expand to show details.
- **Saved talks:** star a talk on the schedule, in the home page highlights or in a speaker's dialog, and it's saved everywhere at once. Saved talks are kept in `localStorage`, so they survive a reload and stay in sync across open tabs.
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
├── composables/
│   └── useSavedTalks.ts # Shared saved-talks state
├── data/
│   ├── schedule.ts      # Days, tracks and sessions: the one schedule dataset
│   └── speakers.ts      # Speakers, linked to their sessions
├── plugins/
│   └── saved-talks.client.ts  # Loads and saves saved talks in localStorage
├── utils/
│   └── sessionCard.ts   # Turns a session into HighlightCard props
└── pages/               # File-based routes
    ├── index.vue          # /
    ├── schedule.vue       # /schedule
    ├── speakers.vue       # /speakers
    └── design-system.vue  # /design-system
docs/                    # README screenshot
public/                  # Favicon, robots.txt
nuxt.config.ts
```

## Design tokens

The colors and fonts are defined as Tailwind v4 theme variables in [`app/assets/css/main.css`](app/assets/css/main.css), so they work both as utilities and as CSS variables:

```css
--color-brand-neutral-900: #00151D;  /* page background */
--color-brand-green-200:   #D1FF66;  /* accent */
```

Typography uses named presets (`text-preset-1` to `text-preset-7`, with `-mobile` and weight variants) instead of one-off font sizes. Font sizes are in `rem`, so text follows the reader's browser text size; pixels are kept for borders, shadows and spacing. Use the existing tokens and presets when adding UI, and check the result on `/design-system`.

The dashed focus ring is defined once, as `--focus-ring` in `main.css`. Use it as a background, usually on `::after`, and set `--focus-ring-color` to change its color:

```css
.thing:focus-visible::after {
  background: var(--focus-ring);
}
```

## Content

- **Sessions** live in [`app/data/schedule.ts`](app/data/schedule.ts), along with the days and tracks. The schedule page, the home page highlights (`highlight: true`), the speaker dialog and `/design-system` all read from it. Each session names its speaker by the speaker's `name`.
- **Speakers** live in [`app/data/speakers.ts`](app/data/speakers.ts). To add one, put an avatar in `app/assets/images/`, import it at the top of the file, and add an entry. A speaker with a session gets their talk title from the schedule; give `talkTitle` only to speakers who aren't on the schedule. Their dialog shows the talk as not yet scheduled, with no save button, because only scheduled talks can be saved. If a session names a speaker who doesn't exist, the app throws an error at startup.

All names, companies and talks are fictional and come from the Frontend Mentor challenge materials.

## Development notes

`nuxt.config.ts` includes a small dev-only Vite plugin (`vite-vue-style-block-cache-guard`) that sends `Cache-Control: no-store` and `Vary: Accept` on Vue `<style>` block requests. It stops the browser from serving stale component styles during hot reload. It has no effect on production builds.

## Deployment

`npm run generate` produces a static site in `.output/public` that any static host can serve (Netlify, Vercel, GitHub Pages, Cloudflare Pages). For server rendering, deploy the output of `npm run build`. See the [Nuxt deployment docs](https://nuxt.com/docs/getting-started/deployment).

## What I learned

**Keeping filter state in the URL.** The schedule page watches `route.query` and turns `?day=` and `?track=` into its filter state, ignoring values that aren't valid days or tracks. This is what lets the track cards on the home page link straight to a filtered schedule. Any link to the schedule can say which day and track it opens on.

```ts
watch(
  () => route.query,
  (query) => {
    selectedDay.value = isDayId(query.day) ? query.day : 'day-01'
    selectedFilters.value = isFilterableTrackId(query.track) ? [query.track] : []
  },
  { immediate: true },
)
```

**Two-way binding with `defineModel`.** `ScheduleFilter` uses `defineModel` three times (`selectedDay`, `selectedFilters`, `myScheduleOnly`), and toggles filters immutably with `filter` and spread syntax. The page owns the state and the filter component only renders the controls, so the component stays reusable and needs no props-and-emit boilerplate. I then used the same pattern for the speaker dialog's `v-model:open` and the session cards' `v-model:saved`.

**Using the native `<dialog>` for the speaker modal.** Calling `showModal()` gives focus trapping, closing with Escape and a `::backdrop` without extra JavaScript. On top of that I added closing on a backdrop click and kept the dialog's `open` state in sync with a Vue `v-model:open`.

**Accessible filter controls.** The day switcher is a `tablist` whose tabs set `aria-selected`. The track and "My schedule" filters are toggle buttons that set `aria-pressed`. The session list is an `aria-live="polite"` region, so screen readers announce when the results change.

**Sharing state between pages and components.** At first each session card kept its bookmark in its own `ref`, so starring a talk on the home page didn't change "My schedule" or the speaker dialog. Now one `useSavedTalks()` composable, built on `useState`, holds the saved talk IDs. Each card gets its saved state through `v-model:saved`. A client-only plugin loads the IDs from `localStorage` after the app mounts, so the server-rendered HTML and the first client render still match.

**One source of data.** Session titles, tracks and times used to be copied in the schedule page, the home page highlights and the speaker data, and the copies had started to drift apart (one track was called `a11y` in one place and `accessibility` in another). Now `data/schedule.ts` is the only place they're defined, and everything else is derived from it.

**Text that scales with the reader's settings.** The font sizes were in pixels, so text ignored the browser's default text size. Switching them to `rem` fixed that, but at 200% text the hero panels clipped their content, because they had fixed heights and `overflow: hidden`. Changing `height` to `min-height` and using `overflow: clip` (which, unlike `hidden`, lets an `aspect-ratio` box grow to fit its content) fixed the panels. I did the same for the speaker cards, buttons and CTA links. Their vertical padding was larger than the space the label actually left, and the fixed height had been hiding that, so I reduced it. The label is centered by flexbox anyway, so sizes at the default text size didn't change. A script that measured 264 elements before and after confirmed it. `overflow-wrap: anywhere` with `hyphens: auto` stops long words from overflowing cards on small screens. Hyphenation only works because the page now declares `lang="en"`.

**Animating to an unknown height.** The expanding session cards animate `grid-template-rows` between `0fr` and `1fr` instead of guessing a `max-height`. The details open smoothly whatever their length.

**Design tokens in Tailwind v4.** I defined the colors and fonts in an `@theme` block, so each token is both a utility class and a CSS variable. Components use scoped styles with BEM-style class names and refer to the shared tokens instead of raw color values; `Button.vue` exposes its colors as `--button-*` variables, so one component covers every button and control variant. The repeated text styles became `text-preset-*` utilities, and the `/design-system` page let me check components on their own before using them in a page.

**Debugging stale styles in development.** During hot reload the browser sometimes showed old component styles. The cause was cached responses for Vue `<style>` blocks. A small dev-only Vite plugin that sends `Cache-Control: no-store` and `Vary: Accept` on those requests fixed it.

## Continued development

- **Schedule every speaker.** 12 of the 20 speakers don't have a session yet, so their talks can't be saved. Loading the full schedule from the challenge's `data.json` would give every talk a time, a room and a save button.
- **Filter state in the URL both ways.** Changing a filter on the page doesn't update the URL yet. Writing the filters back to the query string would make every filtered view shareable, not only the ones linked from the home page.
- **Testing.** Add component tests for the filter logic, and automated accessibility checks such as axe for the dialog and the filter controls.
- **CMS content.** The challenge's optional bonus is pulling speakers and sessions from a headless CMS.

## Acknowledgments

The design, content and assets for this project come from the [Build a multi-page tech conference site](https://www.frontendmentor.io/challenges/tech-conference-site) challenge by [Frontend Mentor](https://www.frontendmentor.io). Frontend Mentor challenges help you improve your coding skills by building realistic projects. The implementation in this repository is my own.

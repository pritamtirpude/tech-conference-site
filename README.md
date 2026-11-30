# Tech Conference Site

A multi-page conference website with a home page, a filterable schedule and a speakers directory. Content is managed in Sanity and rendered with TanStack Start. The idea comes from the [Tech Conference Site challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tech-conference-site).

## Table of contents

- [Tech Conference Site](#tech-conference-site)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
      - [Home Page](#home-page)
      - [Schedule](#schedule)
      - [Speakers](#speakers)
      - [UI \& Accessibility](#ui--accessibility)
    - [Screenshots](#screenshots)
      - [Desktop (1440px)](#desktop-1440px)
      - [Tablet (768px)](#tablet-768px)
      - [Mobile (375px)](#mobile-375px)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [Project structure](#project-structure)
    - [Getting started](#getting-started)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [Useful resources](#useful-resources)
    - [AI Collaboration](#ai-collaboration)
  - [Author](#author)

## Overview

### The challenge

Users should be able to:

#### Home Page

- See the conference brand, tagline, dates, and venue in the hero section
- View the featured keynote, including the speaker, talk title, and session time
- Browse the conference tracks with their names and descriptions
- See a grid of featured speakers, each card linking through to the speakers page
- Browse the schedule highlights with key talks pulled from across the three days
- Use call-to-action links to navigate to the full schedule and speakers pages

#### Schedule

- View the full conference schedule organised by day
- Filter the schedule by day (Day 01, Day 02, or Day 03)
- Filter the schedule by track (Frontend, Performance, A11y, or Tooling), with multiple track filters active at once
- Combine day and track filters to narrow down the list
- Expand and collapse each talk to show or hide its description and location
- Save talks to a personal "My Schedule" using the bookmark button on each talk
- Filter the schedule to show only saved talks via the "My Schedule" filter
- Clear all active filters with the "Clear" button

#### Speakers

- Browse all speakers in a responsive card grid, each card showing the speaker's photo, name, role, company, and the title of their talk
- Open a modal for any speaker to read their full bio and see their session
- Save the speaker's talk to "My Schedule" directly from inside the modal
- Close the modal by clicking the close button, clicking the overlay, or pressing Escape

#### UI & Accessibility

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Navigate the entire site using only their keyboard

### Screenshots

Full-page captures of the home page at each breakpoint.

#### Desktop (1440px)

![Home page on desktop](./docs/screenshots/desktop.png)

#### Tablet (768px)

![Home page on tablet](./docs/screenshots/tablet.png)

#### Mobile (375px)

![Home page on mobile](./docs/screenshots/mobile.png)

### Links

- Repository: [github.com/pritamtirpude/tech-conference-site](https://github.com/pritamtirpude/tech-conference-site)
- Live Site URL: [DevHorizon](https://dev-horizon-site.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- Mobile-first workflow
- [TanStack Start](https://tanstack.com/start) - Full-stack React framework (SSR, server functions)
- [TanStack Router](https://tanstack.com/router) - File-based routing
- [TanStack Query](https://tanstack.com/query) - Data fetching and caching, with SSR dehydration
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Strict mode
- [Tailwind CSS v4](https://tailwindcss.com/) - Styling, with CSS custom properties for theming
- [Motion](https://motion.dev/) - Animations
- [Zustand](https://zustand.docs.pmnd.rs/) - "My Schedule" state, persisted to `localStorage`
- [Sanity](https://www.sanity.io/) - Headless CMS (Studio v6) for speakers, sessions and tracks
- [Turborepo](https://turbo.build/repo) + [pnpm workspaces](https://pnpm.io/workspaces) - Monorepo tooling
- [Vercel](https://vercel.com/) + [Nitro](https://nitro.build/) - Deployment
- ESLint (`@tanstack/eslint-config`) and Prettier

### Project structure

```
apps/
  frontend/   TanStack Start site (port 3000)
  studio/     Sanity Studio (http://localhost:4333/studio)
packages/
  sanity/     @repo/sanity: schemas, types and GROQ queries shared by both apps
```

The frontend queries Sanity from server functions, so the CMS client stays on the server. Routes live in `apps/frontend/src/routes` (`index`, `schedule`, `speakers`). The site also ships SEO tags, `sitemap.xml`, `robots.txt`, and custom loading, error and 404 pages.

On Vercel the frontend and the Studio are deployed as two services of one project, with the Studio mounted at `/studio`.

### Getting started

```bash
pnpm install
pnpm dev          # frontend on http://localhost:3000
```

Other scripts, run from the repo root:

```bash
pnpm --filter studio dev   # Sanity Studio on http://localhost:4333/studio
pnpm build                 # production build
pnpm typecheck             # tsc --noEmit per app
pnpm lint                  # ESLint per app
pnpm check                 # Prettier check
```

To load the starter speakers and sessions into your own Sanity dataset, run `pnpm --filter studio import-data -- --dry-run` to preview, then without `--dry-run` to import. It needs `npx sanity login` first and overwrites edits to those documents.

For absolute canonical and Open Graph URLs, set `VITE_SITE_URL` (for example `https://your-domain.com`, no trailing slash) at build time.

### What I learned

- **Typed data flow with TanStack Start:** `createServerFn` for server-only work, `queryOptions` shared between the route loader (`ensureQueryData`) and the component (`useSuspenseQuery`), so SSR and client navigation use one cache key.
- **Monorepo with a shared internal package:** `@repo/sanity` has no build step; each app's bundler compiles it, and Turbo runs its typecheck before the apps'.
- **Client state that survives reloads:** the saved "My Schedule" talks store only ids in Zustand's `persist` middleware and are rehydrated on the client, which avoids SSR hydration mismatches.
- **Accessible modals and filters:** focus handling, Escape and overlay closing, and keyboard-operable controls.
- **Turbo strict env mode:** any env var a build reads must be declared in `turbo.json`, or it is filtered out.

### Continued development

- Add automated tests (there is no test runner yet), starting with the schedule filtering logic.
- Run automated accessibility audits and test with a screen reader.
- Add a dedicated page for each speaker.

### Useful resources

- [TanStack Start docs](https://tanstack.com/start/latest) - Server functions, SSR and deployment.
- [TanStack Query SSR guide](https://tanstack.com/query/latest/docs/framework/react/guides/ssr) - How dehydration and hydration work with a router.
- [Sanity docs](https://www.sanity.io/docs) - Schemas, GROQ and Studio configuration.
- [Turborepo docs](https://turbo.build/repo/docs) - Task pipelines, caching and environment modes.

### AI Collaboration

I used Claude Code as a mentor-style pair while building this. The repo's `AGENTS.md` tells it to discuss trade-offs and approaches rather than hand over finished solutions, and `CLAUDE.md` / `PROJECT.md` give it the project context.

_Add a line or two on what worked well and what didn't._

## Author

- GitHub - [@pritamtirpude](https://github.com/pritamtirpude)
- Frontend Mentor - [FrontendMentor](https://www.frontendmentor.io/profile/pritamtirpude)

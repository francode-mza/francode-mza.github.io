# AGENTS.md

Operational guide for agents working in `francode-mza.github.io`.

## Purpose

Personal portfolio of Franco Ojeda, published on GitHub Pages at `https://francode-mza.github.io`. It is a static
React site with strict TypeScript, a feature-first architecture with explicit boundaries, and manual composition. It
has no backend and must not grow one without an explicit decision.

The stack and conventions are copied from the `landing/` of the `inmo-flow` repository (Visto Bueno), adapted to a
single frontend package. When this file and that repository disagree, this file wins.

When modifying the site, the goals are to:

- identify the owning feature first;
- make the smallest change that solves the request;
- preserve the layer and feature boundaries;
- build, lint and test every code change;
- keep documentation, configuration and behavior synchronized in the same change.

## Sources of truth and non-duplication

- `README.md`: short human onboarding in Spanish: what the site is, the commands, the license. No architecture rules.
- `AGENTS.md`: the operational contract for agents, in English so models consume one canonical language.
- `CLAUDE.md`: contains only `@AGENTS.md`. Do not duplicate rules there.

If two sources disagree, verify the code, configuration and tests, and fix the stale document in the same change. Do
not infer missing product rules: ask when the content, a route or a section's scope is undefined.

## Decisions

Taken by the owner on 2026-12-02; changing any of them is a new decision, not an implementation detail:

- **Spanish only**: content, URLs and `lang='es-AR'`. There is no i18n layer.
- **Domain**: `francode-mza.github.io`, a GitHub Pages user site served from the domain root (no base path).
- **No analytics** and no cookies.
- **No DevFlow**: there is no plan/spec/review protocol; the workflow below applies.
- **License**: MIT for the code; the written content, images and personal data are © Franco Ojeda, all rights reserved.
- **CSS**: classes prefixed `fc-` and named with BEM.

## Stack and commands

- React 19
- TypeScript 6 (strict)
- Vite 8
- Bun 1.3+
- React Router 7
- Vitest + React Testing Library + jsdom
- ESLint + `eslint-plugin-boundaries`
- dependency-cruiser
- dprint

React Hook Form and Zod are part of the reference stack but are **not installed**: adopt them only when a form exists,
and update this file in the same change.

Commands:

- `bun install`
- `bun run dev` (Vite with HMR on `http://localhost:5173`)
- `bun run build` (typecheck and Vite build)
- `bun run preview`
- `bun run lint` (ESLint and dependency-cruiser)
- `bun run test`
- `bun run test:coverage`
- `bun run format` (the formatter check: part of the gate, never optional)
- `bun run format:write`

Bun is the package manager and local runtime. `bun.lock` is versioned. Do not switch commands to npm.

## Architecture rules

Use a feature-first modular architecture with internal layers:

- `src/app`: global composition, router, layout, home page, configuration, theme and global styles.
- `src/shared`: generic UI primitives and helpers with no business ownership.
- `src/features/<feature>/domain`: types, invariants, policies and ports. No React, no browser APIs.
- `src/features/<feature>/application`: use cases and orchestration over `domain`.
- `src/features/<feature>/infrastructure`: concrete adapters (none exist today: the site has no I/O).
- `src/features/<feature>/ui`: pages, sections, components, hooks, content and styles.

Hard dependency rules, enforced by `eslint.config.cjs` and `.dependency-cruiser.cjs`:

- A feature never imports another feature (`no-cross-feature-imports`).
- `domain` does not depend on React, routing, UI or infrastructure.
- `application` does not depend on UI or concrete adapters.
- `shared` does not depend on `app` or on any feature.
- `app` may depend on everything.

Do not organize the code by technical type at the root (global `components/`, `hooks/`, `pages/`). Prefer feature
ownership and local cohesion. Not every feature needs every layer: a feature whose content is static may have only
`domain/entities` and `ui`.

### Features and the home page

The planned features are `profile` (Perfil: intro and the backend, IA, producto and liderazgo facets), `projects`
(Proyectos: one summary per project and a detail page each) and `career` (Trayectoria: experiences and their
contributions, some with a page of their own). Each feature exposes, from its `index.ts`, the sections and route
definitions the rest of the site needs.

The home page shows pieces of several features, and features cannot import each other, so the home is **not** a
feature: it lives in `src/app/home/` and only composes the summary sections the features export. It owns no content of
its own beyond the placeholder that exists until the features land.

### Composition points

- Router: `src/app/router`
- Layout (header, footer, skip link): `src/app/layout`
- Home page: `src/app/home`
- Theme tokens: `src/app/theme`
- Global styles: `src/app/styles`
- Feature entry modules: `src/features/<feature>/index.ts`

Build-time configuration, when it exists, is read once in `src/app/config/env.ts` and handed to the rest through
composition; features never read `import.meta.env`. Bind implementations in `app`, never inside components, and avoid
hidden singletons.

## Content

Content is typed TypeScript data, never fetched: one file per profile facet, project or experience, under the owning
feature's `ui/content/` (or `domain/entities` for the types it shares with logic). Adding a project means adding a
file; its route, its metadata and its card on the home derive from it. Keep the copy in Spanish (Argentina).

## Routing

- Every route ends in a slash except `/` (`/proyectos/visto-bueno/`): each page is published as `<route>/index.html`,
  so the canonical URL is the one GitHub Pages serves with no redirect. Keep metadata and every `<Link to>` in the same
  form.
- Pages are lazy route modules; `main.tsx` resolves the lazy routes of the current location before rendering, so a
  prerendered page hydrates without a loading flash.
- A base `*` route renders `NotFoundPage`, and `RouteErrorBoundary` handles route errors. Both are non-indexable.
- Route components are thin entry points; no business logic in route declarations.

## SEO and metadata

Search visibility is a functional requirement.

- `src/shared/seo/routeMetadata.ts` is the single source of truth for the title, description, path and indexability
  of each route; `useDocumentMetadata` applies it on navigation. Adding a route means adding its metadata.
- The site will be prerendered (each route written as real HTML and hydrated). Never read `window`, `Date.now()` or a
  random value during render: anything that renders differently on the server and the client is a hydration bug.
- One clear `h1` per page, coherent sectioning, descriptive link text, real text over images.

## Hosting constraints

GitHub Pages serves static files only: no response headers, no redirects, no rewrites, no server logic. A security
policy can only be a `<meta http-equiv>`, a missing path is answered with the root `404.html`, and every URL must map
to a file. Assets referenced from prerendered markup that need a stable URL live in `public/`.

## UI and CSS

- Class names are prefixed `fc-` and follow BEM: `fc-block`, `fc-block__element`, `fc-block--modifier`. One class
  per selector, no descendant chains between blocks, no CSS modules, no inline style objects for anything a class
  can express; inline `style` is reserved for computed values.
- Design tokens live only in `src/app/theme/tokens.css` as `--fc-*` custom properties. CSS never hardcodes a colour,
  a font stack or a radius: it reads a token.
- `src/app/styles/index.css` is the only stylesheet of the entry chunk and imports the tokens and the global sheets
  (`base`, `layout`). Every other stylesheet travels with its owner: a page's CSS in
  `src/features/<feature>/ui/styles/`, imported by the page module; a shared component's CSS next to it.
- Every class must have a live usage in committed UI code. When a component goes, its styles go in the same change.
- Shared UI primitives belong in `src/shared/ui`; feature-specific UI stays in its feature.

## UX and accessibility

- Design every screen for desktop and mobile from the start.
- Semantic HTML first; ARIA only to enhance it. Valid heading hierarchy, landmarks and accessible names.
- Everything keyboard-usable, with visible focus and no keyboard traps. A skip link to `#contenido` on every page.
- Adequate colour contrast; never colour alone to convey meaning.
- Respect `prefers-reduced-motion` for any motion.

## State and effects

- `useState` for local state, `useReducer` for complex local transitions, context only for scoped or app-wide
  cross-cutting state. No global store.
- `useEffect` is an escape hatch for synchronizing with external systems (DOM, browser events, timers). Do not use it
  to derive values computable during render. Clean up every listener, timer and observer.

## Code conventions

- **No comments in code.** Well-named identifiers say what the code does; context belongs in this file or in the
  commit message. No TODOs: a hole found while working is fixed in the same change or raised to the owner, never
  parked. The only exception is a marker a lint rule requires.
- Explicit return types on every function in `src/**`; explicit parameter and variable types in `domain` and
  `application`.
- One import per line. `import type` for types.
- Small files with obvious ownership. No vague names (`helpers.ts`, `utils.ts`, `misc.ts`).
- No abstractions without real duplication or a boundary to isolate. Prefer stable, boring code.
- Naming: `SomethingPage.tsx`, `SomethingSection.tsx`, `SomethingCard.tsx`, `useSomething.ts`, `something.ts` for
  content, `Something.ts` for an entity.

## Formatting

The formatter is mandatory on every change.

- dprint (`dprint.json`): single quotes, semicolons, no trailing commas, 140 columns, 4 spaces, one import per line.
  It also formats JSON and Markdown.
- Run `bun run format:write` before the gate and keep everything it rewrites, also in files the change did not touch.
  `bun run format` must end green.
- Claude Code runs `dprint fmt` on every file it writes through the `PostToolUse` hook
  `.claude/hooks/format-on-edit.sh` (registered in `.claude/settings.json`). It needs `bun install` and never blocks,
  so the check still runs at the end.
- dprint may trim a significant space at the start of a JSX line; write `{' '}` when it matters.

## Testing

- Unit tests for `domain`, `application` and pure modules in `tests/unit/`; component and route tests in `tests/ui/`.
  The tree under each mirrors `src/`.
- Coverage is enforced at 100% for statements, branches, functions and lines on `src/**` (except `main.tsx` and
  `vite-env.d.ts`).
- `vitest.config.ts` runs two projects split by `tests/isolation.ts`: specs that call `vi.mock` or its siblings keep
  one environment per file, the rest share one jsdom per worker. `tests/setup.ts` resets the document, the location,
  the browser stubs and the mocks around every test.
- `tests/timeouts.ts` owns the test and finder timeouts. Assertions on what a page writes in its effects
  (`document.title`, meta tags) wait with `waitFor`.
- Test-only helpers, fixtures and mocks live in `tests/**`, never in `src/**`.
- Test observable behavior, not implementation details. Fix the code for a real failure; never weaken an assertion to
  get green.

## Workflow

1. Run `git status --short` and preserve pre-existing changes.
2. Identify the owning feature, the routes and the tests involved.
3. Implement without unrelated refactors or file moves.
4. Add or update tests for every behavioral change.
5. Run the gate below.
6. Review the complete diff, search for stale references with `rg`, and update the affected documentation.
7. Report the exact commands and results. Never claim something was validated if it was not run.

## Validation gate

| Change                    | Minimum gate                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------- |
| Code, tests or config     | `bun run format:write && bun run build && bun run lint && bun run test:coverage && bun run format` |
| Markdown or documentation | `bun run format`, `git diff --check`, and existing local paths and links                           |

## Git

- The default branch is `main`. Work on a branch for anything larger than a single commit, and delete it once merged.
- Commit messages are in Spanish and describe the change; multi-step work uses `<Tema>, paso N: <qué>`.
- Never commit `.env*`, build output or coverage.

## Documentation upkeep

Update in the same change when applicable:

| If this changes...                                       | Update...                                        |
| -------------------------------------------------------- | ------------------------------------------------ |
| Stack, commands, ports or environment variables          | `README.md` and this file                        |
| Architecture, boundaries, feature layout or routing rule | This file and the enforcement configs            |
| A decision of the «Decisions» section                    | That section, with the date                      |
| Gates, scripts or tooling                                | `README.md`, this file and the executable config |

Keep `CLAUDE.md` exactly equal to `@AGENTS.md`. Do not record ephemeral status ("tests OK") in documentation.

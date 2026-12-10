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

Taken on 2026-12-03:

- **Visual direction**: the reference is [ashutosh1919/masterPortfolio](https://github.com/ashutosh1919/masterPortfolio),
  in a **dark** theme. It is a reference for tone and layout, not a template to copy: its code, assets and look are not
  reused.

Taken on 2026-12-03, closing the «content before brand» stage once the content was written:

- **Simplified visual stage**: the site uses the reference's division between the home, projects and career. The
  header links the last two. The tokens in `src/app/theme/tokens.css` are the site's only theme. There are no web fonts
  or animations. Images, illustrations and icons are limited to the exceptions below. The site keeps the existing
  navigation on one line while it fits.

Taken on 2026-12-03, replacing the masterPortfolio look while keeping its structure:

- **Matrix aesthetic**: green phosphor on black, like a terminal. Every text uses the system monospace stack
  (`--fc-font-mono`), corners are square (every radius token is `0`), titles carry a green glow (`--fc-glow-strong`,
  `--fc-glow-soft`) and the `h1` and section and page titles open with a decorative `>` prompt, written as
  `content: '> ' / ''` so screen readers skip it. Body text is a pale green (`--fc-color-ink`) and saturated green
  (`--fc-color-accent`) is reserved for accents, keeping every text pair at a contrast of at least 4.5:1. There is no
  digital rain or any other motion: the «no animations» rule above still holds. Terminal CSS frameworks (termcss,
  hacker.css, The Monospace Web) were references for the palette only; their classless sheets are not imported, since
  they would style elements outside the `fc-` classes.

Taken on 2026-12-03, adding diagrams to the content:

- **Diagrams**: a project or a contribution may explain itself with diagrams drawn as inline SVG in the prerendered
  markup. They are static and use the site's tokens. `src/shared/ui/Diagram.tsx` draws them from a typed
  definition: green on black, square corners, the monospace stack, arrows in the accent colour. A box says what it is
  by its stroke, never by colour alone: bold for the person, dashed for the model, solid for code that runs on its own,
  dotted for files and data; filled marks a result. When the strokes carry that meaning the diagram has an HTML
  legend. Every diagram has a title and a description for screen readers and a visible caption. On a narrow screen the
  diagram keeps its size and its frame scrolls sideways, rather than shrinking the text out of reading range. A diagram
  that comes from a project's own documentation keeps its content; the conversion changes only its look.

Taken on 2026-12-07, refining the home presentation:

- **Introduction links**: the home puts Proyectos and Trayectoria beside GitHub and LinkedIn using the same navigation
  entries as the header.
- **Evidence in the prose**: when a profile sentence names a pattern, practice or concrete result, link the relevant
  phrase to its evidence in a project or career contribution. Use a section anchor when it brings the reader closer
  to the supporting passage.

Taken on 2026-12-07, putting the profile pyramid on the home:

- **Profile pyramid on the home**: the «Perfil técnico · IA» section (`#habilidades`) draws the profile as a square-based
  pyramid seen in perspective, with facets stacked from the apex.
  The left face is the discipline and the right face the practice with AI, one line per facet (the apex stacks «AI
  native»). Each facet is a row across both faces. Activating it opens two cards connected to the selected row. The discipline is on the
  left and the practices with AI are on the right. Each side has a heading above the card, outlined tags and a short list.
  Their content is `ui/content/pyramid.ts`, and
  `tests/unit/features/profile/pyramid.spec.ts` checks that every label and headline fits its row with the same 0.6
  character rule as the diagrams. The introduction sits above it in two columns and the pyramid takes the full width.
  On a narrow screen the layout changes (see the 2026-12-10 decision).

Taken on 2026-12-08, adding Architecture to the pyramid:

- **Architecture at the base**: the pyramid has six rows, with ARQUITECTURA below BACKEND. Architecture covers domain
  boundaries, transactional systems and incremental modernization. A note below the discipline card highlights modular
  monoliths with DDD for building from zero to one and links to the Visto Bueno architecture page. Its AI card describes how the owner challenges ideas,
  studies alternatives, makes decisions and documents them for each audience in a shared knowledge base. Backend covers
  service development, persistence, integrations and development with AI.

Taken on 2026-12-08, consolidating the profile on the home:

- **Pyramid labels**: Lead keeps its original apex. Each of the five rows below it spans the same height. Their
  labels are vertically centered on both faces, and the AI headlines start at a fixed inset from the central edge.

- **Profile on the home**: the presentation and the pyramid are followed by «Qué hago», with six areas and links to
  their detail pages. The separate skills index at `/perfil/` was retired.

Taken on 2026-12-08, splitting the Visto Bueno project:

- **Visto Bueno**: the project page introduces the product and its development method and links five detail pages:
  Producto, Expediente, Contratos, IA en el producto and Arquitectura. The cover keeps its published section anchors.
  The original diagrams travel with Expediente, Contratos and Arquitectura, and one explicitly fictional case connects
  Expediente and Contratos. IA en el producto presents practices in the rental workflows and in development, with
  diagrams for document review and DevFlow. Producto explains the shared rental core and links the ecosystem's public site and
  the four actor sites for agencies, tenants, owners and listing portals.

Taken on 2026-12-10, adapting the pyramid to mobile:

- **Pyramid on a narrow screen**: below 860px (`COMPACT_PYRAMID_QUERY` in `ProfilePyramid.tsx` and the media query in
  `profile-pyramid.css`, which move together) the pyramid is decoupled from its cards. The frame crops the chart to
  the pyramid itself, without the level labels, and fits the width with no sideways scroll. Activating a row stacks
  the discipline card and the AI card below the pyramid, with the close control in the first one, and scrolls the page
  to them (without motion when the visitor prefers reduced motion). Closing returns focus, and the view, to the row.
  From 860px up the desktop layout, with the cards beside the pyramid, is unchanged.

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
- `bun run build` (typecheck, Vite build and prerender)
- `bun run prerender` (only the prerender, over an existing `dist/`)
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

There are three features, each a slice of the site:

| Feature    | Section     | Routes                                                                                                    |
| ---------- | ----------- | --------------------------------------------------------------------------------------------------------- |
| `profile`  | Perfil      | `/perfil/<faceta>/` per area with `#<subseccion>` anchors                                                 |
| `projects` | Proyectos   | `/proyectos/`, `/proyectos/<proyecto>/`, and `/proyectos/<proyecto>/<seccion>/` for optional detail pages |
| `career`   | Trayectoria | `/trayectoria/`, and `/trayectoria/<experiencia>/<aporte>/` per contribution with a body                  |

All features expose their route builder (`create<Feature>Routes`) through `index.ts`. Projects and career also expose
their navigation builders, and profile exposes its home sections. These entry modules hold only re-exports and define
the public surface of each feature.

The home is a composition point. `src/app/home/HomePage.tsx` renders the profile intro, which owns the page's only
`h1`, the owner's name, the brief presentation and its navigation links. The pyramid follows the intro, followed by
the profile facets section «Qué hago».

A section with no content renders nothing, its routes are not built and its navigation link does not appear: an empty
feature leaves no trace on the published site.

### Composition points

- Router: `src/app/router`
- Layout (header, footer, skip link): `src/app/layout`
- Home page: `src/app/home`
- Prerender and page documents: `src/app/seo`
- Theme tokens: `src/app/theme`
- Global styles: `src/app/styles`
- Route registry: `src/app/router/siteRoutes.ts`
- Navigation: `src/app/layout/siteNavigation.ts`
- Feature entry modules: `src/features/<feature>/index.ts`

There is no build-time configuration: the site URL and the owner's public profiles are constants in
`src/shared/identity/siteOwner.ts` (the domain is a decision, not an environment). If configuration is ever needed, it
is read once in `src/app/config/env.ts` and handed to the rest through composition; features never read
`import.meta.env`. Bind implementations in `app`, never inside components, and avoid
hidden singletons.

## Content

Content is typed TypeScript and TSX, never fetched or parsed: there is no Markdown and no MDX.

- **Where**: under the owning feature's `ui/content/`. `projects.ts` and `experiences.ts` publish their entries in
  display order. Each entry may live in its own file (`ui/content/projects/<slug>.tsx`) and be imported into the list.
  The profile intro is `ui/content/intro.tsx`, the pyramid is `ui/content/pyramid.ts` and the area list is `ui/content/facets.ts`.
- **Shape**: the domain entity holds the data (`slug`, `title`, `summary`…; for experiences `organization`, `role`,
  `start`, `end`; for projects `kind`, `product`, `research` or `method`, shown as «Producto», «I+D» or «Método»); the content entry adds
  `Body`, a component with the long text. A contribution without `Body` is listed but has no page. The projects page
  opens with a lead, `ui/content/projectsLead.ts`, which is also its meta description, and lists the projects in one
  column, in a sub-section per kind: «Producto», «Método», «I+D» (`domain/policies/groupProjectsByKind.ts`), each in the
  list's order; a kind without projects has no sub-section.
- **Project cards**: a project's card shows its `title`, its `vertical` (the industry it serves, in the startup term:
  PropTech, EdTech, HRTech, DevTools; one word of at most 12 characters) and its `summary`. The project page's eyebrow
  reads «Proyecto · <kind> · <vertical>». `tests/unit/features/projects/projects.spec.ts` pins the vertical.
- **Project detail pages**: a `ProjectEntry` can declare an ordered list of `ProjectSectionEntry` objects, each with a
  `slug`, `title`, `summary` and `Body`. The project's cover can render `ProjectSectionIndex` from that same list. Detail
  pages link back to the cover and appear in the site route registry, while the project listing keeps one card per project.
- **Profile areas**: each `ProfileFacetEntry` provides the introduction, evidence-linked highlights and lists for
  «Qué hago». Its ordered `sections` provide the anchor, title and `Body` of each subsection on the detail page.
  `tests/unit/features/profile/facets.spec.tsx` checks the anchors and evidence links.
- **`summary`** provides the listing text and, for entries with a page, its meta description. A summary stays within
  160 characters. Titles stay short enough that `<title> · Franco Ojeda` fits in 65.
- **`Body`** uses semantic JSX for prose, headings, lists and tables, with `Diagram` for figures and `ProjectSectionIndex`
  for a project cover's detail links. No classes and no inline styles: `.fc-article__body` styles its children. Internal
  links use React Router's `Link`.
- **Diagrams** are `DiagramDefinition`s (`src/shared/diagram/DiagramDefinition.ts`) under the owning feature's
  `ui/content/diagrams/<entry>/`, one module per diagram, placed in the `Body` with `<Diagram definition={…} />`.
  A definition holds coordinates in its own `viewBox` (680 wide so far), and the text lays out from
  `src/shared/diagram/diagramGeometry.ts`, which rounds every coordinate to two decimals. Text is not measured in
  the browser: a character counts as 0.6 of its font size, and `tests/unit/features/diagrams.spec.ts` checks every
  diagram of every feature against that: each text fits its box, nothing leaves the canvas, every arrow is long
  enough to show its head and the legend only names strokes the diagram uses. The font sizes in
  `src/shared/ui/diagram.css` and in `diagramGeometry.ts` move together.
- **Slugs** are lowercase words joined by hyphens, unique per list; they become the URL.
- **Dates** are `YearMonth` strings (`'2023-03'`), formatted by `features/career/domain/policies/formatPeriod.ts` with
  its own month names, never with `Date` or `Intl`, so the prerender and the browser print the same text. Experiences
  are listed newest first; `end: null` means ongoing.
- **Experience groups**: the career list (`experiences.ts`, typed `CareerEntry`) also takes an `ExperienceGroup`: minor
  positions gathered under one entry with a `title`, whole-year `start` and `end` (`'2014'`), a `summary` for the
  timeline and its `positions` (`role`, `organization`), shown without descriptions. A group has no pages.
- **Career page**: two sub-sections. «Resumen» is a tree with one branch per entry (start year, then organization and
  role, or the group's title and summary) linking the entry by anchor (`#<slug>`). «Detalle», after a divider, hangs
  each entry from a vertical line headed by its start year, with its contributions or positions drawn as the same
  tree.
- **Images** live in `public/images/<feature>/` (stable URLs for the prerender), as WebP with explicit `width` and
  `height`. None exist yet.
- Keep the copy in Spanish (Argentina).

`tests/unit/app/router/siteRoutes.spec.ts` checks every route built from the real content: unique paths ending in a
slash, valid slugs, title and description lengths, and page modules that exist. A content mistake fails the gate.

## Routing

- `src/app/router/siteRoutes.ts` is the registry: `createSiteRoutes()` returns the home plus every route the features
  build from their content, each a `SiteRoute` (`shared/routing/siteRoute.ts`) with its metadata, its lazy page and
  its `pageModule` (the page's source path, which the prerender uses to link the page's CSS). The router, the
  prerender, the sitemap and `llms.txt` all read it; there is no second list of routes.
- Content routes are static, one per entry (`proyectos/visto-bueno`), not `:slug` parameters: the page receives its
  entry as a prop and an unknown slug falls through to the `*` route, so features never handle a missing entry.
- Every route ends in a slash except `/`: each page is published as `<route>/index.html`, so the canonical URL is the
  one GitHub Pages serves with no redirect. Keep metadata and every `<Link to>` in the same form.
- Pages are lazy route modules; `main.tsx` resolves the lazy routes of the current location before rendering, so a
  prerendered page hydrates without a loading flash.
- A base `*` route renders `NotFoundPage`, and `RouteErrorBoundary` handles route errors. Both are non-indexable.
- The header navigation (`SITE_NAVIGATION`) concatenates the projects and career navigation builders, which link
  their listing pages by path. The owner's name in the header links the home. `/#habilidades` reaches the pyramid,
  and `/#que-hago` reaches the overview.

## SEO and prerendering

Search visibility is a functional requirement.

- Each `SiteRoute` carries its `RouteMetadata` (title, description, path, publication, indexability). The site-level
  ones (home, not found, error) are in `src/shared/seo/routeMetadata.ts`; content pages get theirs from
  `publishedPageMetadata`, built from the entry. The same object feeds the prerender and `useDocumentMetadata`.
- `isPublished` decides whether the prerender writes the page (`publishedRoutes`); `isIndexable` decides the `robots`
  meta, the canonical url and whether the route reaches `sitemap.xml` and `llms.txt` (`indexableMetadata`). An indexable
  route is always published. `notFound` and `routeError` are neither. Indexable titles stay within 65 characters and
  descriptions within 160; `tests/unit/app/router/siteRoutes.spec.ts` pins these invariants.
- Only indexable routes carry `<link rel="canonical">` and `og:url`: a canonical on a `noindex` page sends contradictory
  signals. `useDocumentMetadata` removes both when the visitor moves to a non-indexable route.
- `src/shared/seo/documentHead.ts` builds the meta tags and the JSON-LD graph (a `Person` with the profiles of
  `SITE_OWNER` as `sameAs`, and a `WebSite`). Keep it pure: it runs in Bun during the prerender and in the browser.
- `scripts/prerender.ts` runs after `vite build` and only orchestrates I/O; every decision lives in tested modules:
  `renderRouteMarkup` renders a location with the static router, `buildPageDocument` turns the built `index.html`
  into the page (CSP, head tags, title, page stylesheets, markup), `pageStylesheets` reads the Vite manifest, and
  `crawlerFiles` and `llmsTxt` write `sitemap.xml`, `robots.txt` and `llms.txt`. It writes every published route as
  `<route>/index.html` plus `404.html`, and deletes `dist/.vite/` so the manifest is not published.
- `buildPageDocument` fails the build when the template lacks one of its anchors (the charset meta, the title, the
  entry stylesheet, the empty root), so a change to `index.html` cannot silently produce unprocessed pages.
- Each lazy page's CSS is linked in its prerendered HTML so it hydrates styled: the prerender reads the `pageModule` of
  each route in the Vite manifest. A new page module only needs the right `pageModule` in its route builder; the
  registry test fails if the file does not exist.
- The client **hydrates** the prerendered markup (`main.tsx` picks `hydrateRoot` when the root already has children,
  after resolving the lazy routes of the location). Never read `window`, `Date.now()` or a random value during render:
  anything that renders differently in the prerender and the browser is a hydration bug. The prerender runs without a
  DOM, so a render that touches `window` fails the build.
- The static router renders with `hydrate={false}`: the site has no loaders, so the router needs no hydration data and
  the pages carry no inline script. Adopting a loader means revisiting this and the CSP together.
- There is no social image yet (`twitter:card` is `summary`); it arrives with the brand.
- One clear `h1` per page, coherent sectioning, descriptive link text, real text over images.

## Hosting constraints

GitHub Pages serves static files only: no response headers, no redirects, no rewrites, no server logic. A missing path
is answered with the root `404.html`, and every URL must map to a file.

The security policy can only be a `<meta http-equiv>`. `src/app/seo/contentSecurityPolicy.ts` defines it and the
prerender writes it into every page, right after the charset (it is not in `index.html`, so the Vite dev server, which
injects inline scripts and styles, keeps working). Everything is `'self'`, with no `'unsafe-inline'`: no inline
script, no `style` attribute in prerendered markup, no third-party origin. `frame-ancestors` cannot be set from a meta
tag, so the site cannot forbid being framed. Loosening the policy is an explicit decision. Assets referenced from prerendered markup that need a stable URL live in `public/`.

## Continuous integration and deploy

- `.github/workflows/verify.yml` is the one verification, reusable (`workflow_call`): `bun install --frozen-lockfile`,
  `format`, `lint`, `build` and `test:coverage`, the same gate as local. Bun's version comes from `packageManager` in
  `package.json`; change it there, never in a workflow.
- `.github/workflows/pull-request.yml` runs the verification on every pull request.
- `.github/workflows/main.yml` runs on every push to `main` and on demand (`workflow_dispatch`): the verification, then
  the `deploy` job, which builds again and publishes `dist/` with the official Pages actions (`configure-pages`,
  `upload-pages-artifact`, `deploy-pages`). Only that job holds `pages: write` and `id-token: write`; the `pages`
  concurrency group never cancels a deployment in progress.
- Pages publishes the artifact as it is, without Jekyll, so there is no `.nojekyll`. The repository's Pages source must
  be **GitHub Actions** (Settings → Pages), a setting of the repository, not of the code.
- `.github/dependabot.yml` updates `bun` and `github-actions` weekly, grouping minor and patch updates into one pull
  request; TypeScript majors are ignored until adopted on purpose. A Dependabot pull request passes the same
  verification and is merged like any other change.
- A change to a workflow is validated by its first run on GitHub: report it as unverified until then.

## UI and CSS

- Class names are prefixed `fc-` and follow BEM: `fc-block`, `fc-block__element`, `fc-block--modifier`. One class
  per selector, no descendant chains between blocks, no CSS modules and no `style` prop: the CSP blocks `style`
  attributes in prerendered markup. A computed value is set from an effect through the CSSOM
  (`element.style.setProperty('--fc-…', value)`) and read by a class.
- Design tokens live only in `src/app/theme/tokens.css` as `--fc-*` custom properties. CSS never hardcodes a colour,
  a font stack or a radius: it reads a token.
- `src/app/styles/index.css` is the only stylesheet of the entry chunk and imports the tokens and the global sheets
  (`base`, `layout`). Every other stylesheet travels with its owner: a page's CSS in
  `src/features/<feature>/ui/styles/`, imported by the page module; a shared component's CSS next to it.
- Content travels in the entry chunk, so a shared component that content uses cannot import its own CSS without
  making it global. `src/shared/ui/diagram.css` is imported by the pages whose content holds diagrams
  (`ProjectPage` and `ProjectSectionPage`); a page that starts showing diagrams imports it too.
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
| Gates, scripts, tooling or workflows                     | `README.md`, this file and the executable config |

Keep `CLAUDE.md` exactly equal to `@AGENTS.md`. Do not record ephemeral status ("tests OK") in documentation.

# Implementation assumptions

## Branding (from `blp27`)

The reference project **blp27** (`/Users/ronanoleary/code/blp27`) was inspected and not modified.

| Element | Adopted convention |
|--------|---------------------|
| Fonts | Inter (body), Outfit (display/headings), JetBrains Mono (code) |
| Palette | Black `#000000`, white `#ffffff`, accent red Tailwind `red-600` (`#dc2626`), teal `#0c272e` for optional accents |
| Typography | Bold display headings, `tracking-tighter` on titles, `tracking-widest uppercase` on nav |
| Chrome | `border-b` header, thick `border-b-8 border-red-600` hero bands, 2px button borders |
| Motion | Reduced-motion respected; no view-transition dependency in Groundwork (Vite SPA) |

Groundwork adds **light/dark/system** theme via `class="dark"` because the RAG demo is a long-session tool; blp27 is predominantly light marketing pages with black hero sections.

Logo assets were not copied; the wordmark uses **Groundwork.** with red full stop, echoing **busylittlepixels** styling.

## Runtime

- **pnpm workspaces** only (no Turborepo/Nx).
- **API** targets Cloudflare Workers (`wrangler dev` on port 8787).
- **Web** proxies `/api` to the worker during local development.
- Database assumed to be **Supabase-hosted PostgreSQL** with `pgvector`; migrations live in `supabase/migrations/`.

## Security (scaffold phase)

- Anonymous users will query seeded data; ingestion/deletion/re-index require `ADMIN_API_KEY` (middleware not yet wired).
- Service role key must never ship to the browser.

## Demonstration mode

- If `DEMONSTRATION_MODE=true` or `OPENAI_API_KEY` is unset, `/health` reports `mode: "demonstration"`.
- Recorded fixtures live in `packages/shared/src/demo/`; the Playground labels them **Recorded fixture**. Full setup and troubleshooting: [demonstration-mode.md](./demonstration-mode.md).
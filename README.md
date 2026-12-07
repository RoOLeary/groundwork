# Groundwork

**Retrieval-Augmented Knowledge Engine** — a Busy Little Pixels portfolio demonstration.

> Answers grounded in evidence, not assumptions.

Groundwork is a transparent RAG application: inspect retrieval scores, context assembly, citations, latency, token usage, and evaluation metrics — not a generic chat wrapper.

## Stack

| Layer | Technology |
|-------|------------|
| Web | React, TypeScript, Vite, Tailwind CSS 4, Zustand, TanStack Query, React Router, Zod, Lucide |
| API | Hono on Cloudflare Workers |
| Data | Supabase (PostgreSQL + pgvector) |
| AI | OpenAI SDK (embeddings + chat) — direct integration, no LangChain |

## Repository layout

```text
groundwork/
  apps/web/          # SPA
  apps/api/          # Hono worker
  packages/shared/   # Zod schemas and shared constants
  supabase/migrations/
  fixtures/          # Synthetic Northline Systems handbook (growing)
  docs/
```

## Local development

```bash
cd groundwork
pnpm install
pnpm dev          # web :5173 + api :8787 (parallel)
```

- Web: http://localhost:5173  
- API: http://localhost:8787/health (proxied at http://localhost:5173/api/health)

### Database

1. Create a Supabase project and enable the `vector` extension.
2. Apply `supabase/migrations/20251206230000_initial_schema.sql`.
3. Copy `.env.example` to `.env` at the repo root. `pnpm dev:api` loads it into the Worker via Wrangler `--env-file`; you can also use `apps/api/.dev.vars` for secrets-only overrides.

### Demonstration mode

Set `DEMONSTRATION_MODE=true` or omit `OPENAI_API_KEY` to run without live inference. The API reports `mode: "demonstration"` on `/health`; **Playground** serves recorded Northline handbook fixtures with retrieval traces and citations (labeled **Recorded fixture**).

## Implementation status

- [x] Monorepo scaffold and shared TypeScript contracts
- [x] BLP-aligned UI shell and routes
- [x] Initial SQL migrations
- [x] Sample fixture document
- [ ] Ingestion, embeddings, retrieval, generation (live)
- [x] Playground with recorded demonstration fixtures
- [ ] Index explorer, evaluations
- [ ] Tests, deployment docs, full handbook dataset

See [`docs/README.md`](docs/README.md) for documentation index; [ELI5](docs/ELI5.md) for a plain-language overview; [demonstration mode](docs/demonstration-mode.md) and [`docs/ASSUMPTIONS.md`](docs/ASSUMPTIONS.md) for env and branding assumptions.

## Branding

Visual identity follows [Busy Little Pixels](https://busylittlepixels.com). Reference project: `blp27` (read-only).

## Licence

Private portfolio project unless otherwise noted.# groundwork

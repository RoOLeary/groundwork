# Groundwork documentation

This folder holds design notes and runbooks for the Groundwork repo. It is not user-facing product copy; it explains how the project is built and how to run it locally.

## What to read when

| Document | Use it when you need… |
|----------|------------------------|
| [ELI5](./ELI5.md) | A plain-language tour of Groundwork, RAG, the Playground, and demonstration vs live — no jargon required |
| [Demonstration mode](./demonstration-mode.md) | To run the portfolio demo without OpenAI, understand recorded fixtures, env vars, and Playground behavior |
| [Architecture](./architecture.md) | A high-level picture of the RAG pipeline, components, and data flow |
| [Implementation assumptions](./ASSUMPTIONS.md) | Branding rules (BLP), runtime choices, security scaffold, and historical decisions |

The repo root [README](../README.md) covers install, `pnpm dev`, and implementation status.

## Related material outside `docs/`

| Location | Contents |
|----------|----------|
| [`.env.example`](../.env.example) | Template for local secrets and `DEMONSTRATION_MODE` |
| [`fixtures/documents/`](../fixtures/documents/) | Source Markdown for the synthetic **Northline Systems** handbook |
| [`packages/shared/src/demo/`](../packages/shared/src/demo/) | Recorded query responses, citations, and traces served in demonstration mode |
| [`supabase/migrations/`](../supabase/migrations/) | PostgreSQL + pgvector schema for live mode (not required for the recorded demo) |

## Conventions

- **Live** — real embeddings, retrieval from Supabase, and chat completion via OpenAI (pipeline still in progress).
- **Demonstration** — no provider calls; the API returns pre-recorded structures that match the shared `QueryResponse` contract so the Playground can show retrieval and generation UI realistically.
- **Fixture** — either handbook source files under `fixtures/` or typed demo payloads under `packages/shared/src/demo/`.

When you add a new doc here, link it from this file and, if it affects onboarding, add a one-line pointer in the root README.
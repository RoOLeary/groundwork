# Demonstration mode

Demonstration mode lets you explore Groundwork’s **inspectable RAG UX**—citations, retrieved chunks, pipeline stages, token usage—without a Supabase database or OpenAI credentials. It is the intended path for local portfolio demos and for reviewers who only need the Playground.

## How the API decides the mode

The Worker checks bindings on every request that cares about mode (for example `/health`, `POST /query`, `GET /documents`).

```text
DEMONSTRATION_MODE === "true"  →  demonstration (wins even if OPENAI_API_KEY is set)
OPENAI_API_KEY missing/empty   →  demonstration
otherwise                        →  live
```

Logic lives in `apps/api/src/middleware/demo-mode.ts`.

`GET /health` returns:

```json
{
  "status": "ok",
  "mode": "demonstration",
  "timestamp": "...",
  "version": "0.1.0"
}
```

The Playground shows a **Demonstration** or **Live** badge from this endpoint.

## Environment variables

| Variable | Where to set | Notes |
|----------|----------------|-------|
| `DEMONSTRATION_MODE` | Repo root `.env` | Must be the string `true` to force demonstration when an API key is present |
| `OPENAI_API_KEY` | `.env` or `apps/api/.dev.vars` | If unset, demonstration mode is automatic |
| Other API secrets | Same | Not required for recorded fixtures |

### Local development

1. Copy [`.env.example`](../.env.example) to `.env` at the **repo root**.
2. Set `DEMONSTRATION_MODE=true` (and leave `OPENAI_API_KEY` empty unless you are testing live mode later).
3. Start the stack: `pnpm dev` (web on `:5173`, API on `:8787`).

The API dev script loads the root `.env` into the Worker:

```text
wrangler dev ... --env-file ../../.env
```

Wrangler does **not** read the monorepo root `.env` unless that flag is set or you duplicate values in `apps/api/.dev.vars`. If you set `DEMONSTRATION_MODE` only in root `.env` but the Worker never sees it, and you still have a key in `.dev.vars`, `/health` can report `live` while you expect demonstration.

Restart `pnpm dev:api` after changing `.env`.

### Production (Cloudflare)

Set `DEMONSTRATION_MODE` as a Worker variable in `wrangler.toml` `[vars]` or in the Cloudflare dashboard. Root `.env` is not deployed.

## What works in demonstration mode

| Endpoint | Behavior |
|----------|----------|
| `GET /health` | `mode: "demonstration"` |
| `GET /documents` | One indexed handbook document (metadata only in the list) |
| `POST /query` | Returns a **recorded** `QueryResponse` (answer, citations, trace, usage) |
| Ingestion, live retrieval, evaluations | Not implemented; live-only routes return `501` or empty lists |

Open **http://localhost:5173/playground**, pick a sample question (or type your own), and click **Run query**.

### Sample questions

These match fixtures in `packages/shared/src/demo/queries.ts` (also exposed as chips in the UI):

| Chip | Example question |
|------|------------------|
| Code review | What are the code review requirements at Northline? |
| Branch naming | How should we name Git branches? |
| Deprecated runbook | Is the 2024 PagerDuty incident runbook still valid? |

Free-text questions are matched by keywords (for example “branch”, “code review”, “pagerduty”). Unmatched text falls back to the code-review fixture so the UI always has something to show during demos.

### Handbook source

Narrative source text lives under [`fixtures/documents/northline-engineering-standards.md`](../fixtures/documents/northline-engineering-standards.md). Recorded chunks in the API response are derived from that document; they are not loaded from disk at runtime in demonstration mode.

## Response shape and UI labels

Shared contract: `queryResponseSchema` in `packages/shared/src/schemas/query.ts`.

Important fields for the demo:

| Field | Meaning |
|-------|---------|
| `mode` | `"demonstration"` or `"live"` |
| `recorded` | `true` for fixtures; UI shows **Recorded fixture** |
| `answer` | Canned model-style answer grounded in citations |
| `citations` | Excerpts tied to chunk IDs |
| `trace` | Pipeline stages (`embed_query` and `generate` marked **skipped** with `recorded_fixture`) |
| `trace.retrievedChunks` | Ranked chunks with semantic/hybrid scores |

Live mode will use the same schema so the Playground does not fork; only `recorded` and stage details change.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---------|----------------|-----|
| Playground is an empty placeholder | Old build or wrong route | Use `/playground`; restart `pnpm dev` |
| **Live** badge, query returns 501 | Worker not in demonstration mode | Set `DEMONSTRATION_MODE=true` in root `.env`, restart API; confirm `curl localhost:8787/health` |
| `.env` ignored | API started without `--env-file` | Use `pnpm dev:api` from current `apps/api/package.json` script |
| No OpenAI but still `live` | Key in `apps/api/.dev.vars` or shell | Remove key or set `DEMONSTRATION_MODE=true` |
| Query works in curl but not in browser | Web proxy | Use `/api/query` via Vite proxy or check `VITE_API_BASE_URL` |

Quick checks:

```bash
curl -s http://localhost:8787/health
curl -s -X POST http://localhost:8787/query \
  -H 'Content-Type: application/json' \
  -d '{"question":"How should we name Git branches?"}'
```

## Extending the demo

1. Edit or add handbook Markdown under `fixtures/documents/`.
2. Add matchers, chunks, and a template in `packages/shared/src/demo/queries.ts` (and a chip in `DEMO_SAMPLE_QUESTIONS`).
3. Adjust `DEMO_DOCUMENTS` in `packages/shared/src/demo/documents.ts` if the corpus list should change.
4. Run tests: `pnpm --filter @groundwork/shared test` and `pnpm --filter @groundwork/api test`.

When live ingestion exists, the same handbook can be indexed for real retrieval; demonstration fixtures remain the offline fallback for portfolio hosting without secrets.
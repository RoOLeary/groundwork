# Groundwork architecture (overview)

```mermaid
flowchart LR
  subgraph client [Web SPA]
    UI[React routes]
    ZQ[TanStack Query]
    ZS[Zustand]
  end

  subgraph worker [Cloudflare Worker API]
    H[Hono routes]
    ING[Ingestion]
    RET[Retrieval]
    GEN[Generation]
    EVAL[Evaluation]
  end

  subgraph data [Supabase PostgreSQL]
    DOC[documents]
    CHK[document_chunks + pgvector]
    QR[query_runs]
  end

  subgraph providers [Providers]
    OAI[OpenAI embeddings + chat]
  end

  UI --> ZQ --> H
  H --> ING --> DOC
  ING --> CHK
  H --> RET --> CHK
  RET --> OAI
  H --> GEN --> RET
  GEN --> OAI
  GEN --> QR
```

## Design intent

- **No agent framework** — explicit services for chunking, embedding, retrieval, generation, and evaluation.
- **Inspectable pipeline** — every query produces a structured execution trace persisted and returned to the client.
- **Hybrid retrieval** — semantic (pgvector), keyword (FTS), and RRF fusion are first-class strategies.

See the project README for local setup and the implementation roadmap.
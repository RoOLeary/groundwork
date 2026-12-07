-- Groundwork initial schema (PostgreSQL + pgvector)
-- Run via Supabase CLI or SQL editor after enabling the vector extension.

create extension if not exists vector;
create extension if not exists pgcrypto;

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  filename text,
  content text not null,
  content_hash text not null unique,
  content_type text not null check (content_type in ('text/plain', 'text/markdown', 'manual')),
  status text not null default 'pending' check (
    status in ('pending', 'processing', 'indexed', 'failed', 'deleted')
  ),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists documents_status_idx on documents (status);
create index if not exists documents_content_fts_idx on documents using gin (to_tsvector('english', content));

create table if not exists document_chunks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references documents (id) on delete cascade,
  chunk_index int not null,
  content text not null,
  token_count int not null,
  embedding vector(1536),
  embedding_model text not null default 'text-embedding-3-small',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (document_id, chunk_index)
);

create index if not exists document_chunks_document_id_idx on document_chunks (document_id);
create index if not exists document_chunks_embedding_idx on document_chunks using ivfflat (embedding vector_cosine_ops)
  with (lists = 100);
create index if not exists document_chunks_content_fts_idx on document_chunks using gin (to_tsvector('english', content));

create table if not exists query_runs (
  id uuid primary key default gen_random_uuid(),
  query text not null,
  retrieval_strategy text not null,
  retrieval_configuration jsonb not null default '{}'::jsonb,
  response text,
  retrieved_chunk_ids uuid[] not null default '{}',
  retrieval_duration_ms int,
  generation_duration_ms int,
  total_duration_ms int,
  input_tokens int,
  output_tokens int,
  estimated_cost numeric(12, 6),
  model text not null,
  status text not null check (
    status in (
      'pending',
      'streaming',
      'completed',
      'insufficient_context',
      'invalid_citations',
      'retrieval_failed',
      'generation_failed',
      'cancelled'
    )
  ),
  created_at timestamptz not null default now()
);

create index if not exists query_runs_created_at_idx on query_runs (created_at desc);

create table if not exists evaluation_cases (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  expected_answer text not null,
  expected_document_ids uuid[] not null default '{}',
  expected_chunk_ids uuid[] not null default '{}',
  category text not null,
  created_at timestamptz not null default now()
);

create table if not exists evaluation_runs (
  id uuid primary key default gen_random_uuid(),
  evaluation_case_id uuid not null references evaluation_cases (id) on delete cascade,
  query_run_id uuid references query_runs (id) on delete set null,
  retrieval_metrics jsonb not null default '{}'::jsonb,
  generation_metrics jsonb not null default '{}'::jsonb,
  configuration jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
export const PRODUCT = {
  name: "Groundwork",
  descriptor: "Retrieval-Augmented Knowledge Engine",
  tagline: "Answers grounded in evidence, not assumptions.",
  brandUrl: "https://busylittlepixels.com",
  brandName: "Busy Little Pixels",
} as const;

export const DEFAULT_CHUNK_TOKENS = 500;
export const DEFAULT_CHUNK_OVERLAP_TOKENS = 75;

export const DEFAULT_EMBEDDING_MODEL = "text-embedding-3-small";
export const DEFAULT_EMBEDDING_DIMENSIONS = 1536;

export const RETRIEVAL_STRATEGIES = ["semantic", "keyword", "hybrid"] as const;
export type RetrievalStrategy = (typeof RETRIEVAL_STRATEGIES)[number];

export const DOCUMENT_STATUSES = [
  "pending",
  "processing",
  "indexed",
  "failed",
  "deleted",
] as const;
export type DocumentStatus = (typeof DOCUMENT_STATUSES)[number];

export const CONTENT_TYPES = ["text/plain", "text/markdown", "manual"] as const;

export const QUERY_RUN_STATUSES = [
  "pending",
  "streaming",
  "completed",
  "insufficient_context",
  "invalid_citations",
  "retrieval_failed",
  "generation_failed",
  "cancelled",
] as const;
export type QueryRunStatus = (typeof QUERY_RUN_STATUSES)[number];
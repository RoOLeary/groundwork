import { z } from "zod";
import { CONTENT_TYPES, DOCUMENT_STATUSES } from "../constants/index";

export const ingestManualBodySchema = z.object({
  title: z.string().min(1).max(500),
  content: z.string().min(1).max(500_000),
  metadata: z.record(z.unknown()).optional(),
});

export const ingestFileMetaSchema = z.object({
  title: z.string().min(1).max(500).optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const chunkingConfigSchema = z.object({
  chunkTokens: z.number().int().min(64).max(4096).default(500),
  overlapTokens: z.number().int().min(0).max(1024).default(75),
});

export const documentSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  filename: z.string().nullable(),
  content: z.string(),
  content_hash: z.string(),
  content_type: z.enum(CONTENT_TYPES),
  status: z.enum(DOCUMENT_STATUSES),
  metadata: z.record(z.unknown()),
  created_at: z.string(),
  updated_at: z.string(),
});

export type IngestManualBody = z.infer<typeof ingestManualBodySchema>;
export type ChunkingConfig = z.infer<typeof chunkingConfigSchema>;
export type Document = z.infer<typeof documentSchema>;
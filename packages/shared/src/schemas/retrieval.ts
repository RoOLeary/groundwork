import { z } from "zod";
import { RETRIEVAL_STRATEGIES } from "../constants/index";

export const retrievalConfigSchema = z.object({
  strategy: z.enum(RETRIEVAL_STRATEGIES).default("semantic"),
  topK: z.number().int().min(1).max(50).default(8),
  minSimilarity: z.number().min(0).max(1).default(0.2),
  maxContextTokens: z.number().int().min(256).max(32_000).default(4096),
  documentIds: z.array(z.string().uuid()).optional(),
  categories: z.array(z.string()).optional(),
  ragEnabled: z.boolean().default(true),
});

export const standaloneRetrievalBodySchema = z.object({
  query: z.string().min(1).max(8_000),
  config: retrievalConfigSchema.partial().optional(),
});

export const retrievedChunkSchema = z.object({
  chunkId: z.string().uuid(),
  documentId: z.string().uuid(),
  documentTitle: z.string(),
  chunkIndex: z.number().int(),
  content: z.string(),
  tokenCount: z.number().int(),
  semanticScore: z.number().nullable(),
  keywordScore: z.number().nullable(),
  hybridScore: z.number().nullable(),
  rank: z.number().int(),
  includedInContext: z.boolean(),
});

export type RetrievalConfig = z.infer<typeof retrievalConfigSchema>;
export type RetrievedChunk = z.infer<typeof retrievedChunkSchema>;
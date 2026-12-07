import { z } from "zod";
import { QUERY_RUN_STATUSES } from "../constants/index";
import { retrievalConfigSchema, retrievedChunkSchema } from "./retrieval";

export const queryBodySchema = z.object({
  question: z.string().min(1).max(8_000),
  config: retrievalConfigSchema
    .extend({
      model: z.string().min(1).default("gpt-4.1-mini"),
      compareWithoutRag: z.boolean().default(false),
    })
    .partial()
    .optional(),
});

export const pipelineStageSchema = z.object({
  stage: z.string(),
  status: z.enum(["pending", "running", "completed", "failed", "skipped"]),
  durationMs: z.number().nullable(),
  detail: z.record(z.unknown()).optional(),
});

export const executionTraceSchema = z.object({
  requestId: z.string(),
  stages: z.array(pipelineStageSchema),
  retrievedChunks: z.array(retrievedChunkSchema),
  metadata: z.record(z.unknown()),
});

export const queryRunSchema = z.object({
  id: z.string().uuid(),
  query: z.string(),
  status: z.enum(QUERY_RUN_STATUSES),
  response: z.string().nullable(),
  model: z.string(),
  created_at: z.string(),
});

export const citationSchema = z.object({
  chunkId: z.string().uuid(),
  documentTitle: z.string(),
  excerpt: z.string(),
});

export const queryResponseSchema = z.object({
  requestId: z.string(),
  mode: z.enum(["live", "demonstration"]),
  recorded: z.boolean(),
  status: z.enum(QUERY_RUN_STATUSES),
  question: z.string(),
  answer: z.string(),
  citations: z.array(citationSchema),
  trace: executionTraceSchema,
  model: z.string(),
  usage: z
    .object({
      promptTokens: z.number().int().nonnegative(),
      completionTokens: z.number().int().nonnegative(),
      totalTokens: z.number().int().nonnegative(),
    })
    .optional(),
});

export const demoSampleQuestionSchema = z.object({
  id: z.string(),
  label: z.string(),
  question: z.string(),
});

export type QueryBody = z.infer<typeof queryBodySchema>;
export type QueryResponse = z.infer<typeof queryResponseSchema>;
export type Citation = z.infer<typeof citationSchema>;
export type ExecutionTrace = z.infer<typeof executionTraceSchema>;
export type DemoSampleQuestion = z.infer<typeof demoSampleQuestionSchema>;
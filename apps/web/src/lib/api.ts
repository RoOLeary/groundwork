import {
  healthResponseSchema,
  type QueryResponse,
} from "@groundwork/shared";
import type { z } from "zod";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "/api";

type HealthResponse = z.infer<typeof healthResponseSchema>;

type ApiErrorBody = {
  error: {
    code: string;
    message: string;
    requestId?: string;
  };
};

async function parseJson<T>(res: Response): Promise<T> {
  const body = (await res.json()) as T | ApiErrorBody;
  if (!res.ok) {
    const err = body as ApiErrorBody;
    throw new Error(err.error?.message ?? `Request failed (${res.status})`);
  }
  return body as T;
}

export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch(`${API_BASE}/health`);
  return parseJson<HealthResponse>(res);
}

export async function submitQuery(question: string): Promise<QueryResponse> {
  const res = await fetch(`${API_BASE}/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  return parseJson<QueryResponse>(res);
}
import { zValidator } from "@hono/zod-validator";
import { DEMO_DOCUMENTS, ingestManualBodySchema } from "@groundwork/shared";
import { Hono } from "hono";
import { isDemonstrationMode } from "../middleware/demo-mode.ts";
import type { ApiBindings } from "../types.ts";

export const documentRoutes = new Hono<{
  Bindings: ApiBindings;
  Variables: { requestId: string };
}>().get("/", (c) => {
  if (isDemonstrationMode(c)) {
    return c.json({ documents: DEMO_DOCUMENTS, total: DEMO_DOCUMENTS.length });
  }
  return c.json({ documents: [], total: 0 });
});

documentRoutes.post("/ingest/manual", zValidator("json", ingestManualBodySchema), (c) => {
  return c.json(
    {
      error: {
        code: "not_implemented",
        message: "Document ingestion will be available after admin authentication is configured.",
        requestId: c.get("requestId"),
      },
    },
    501,
  );
});
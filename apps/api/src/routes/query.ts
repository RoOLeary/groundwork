import { zValidator } from "@hono/zod-validator";
import { buildDemonstrationQueryResponse, queryBodySchema } from "@groundwork/shared";
import { Hono } from "hono";
import { isDemonstrationMode } from "../middleware/demo-mode.ts";
import type { ApiBindings } from "../types.ts";

export const queryRoutes = new Hono<{
  Bindings: ApiBindings;
  Variables: { requestId: string };
}>().post("/", zValidator("json", queryBodySchema), (c) => {
  const { question } = c.req.valid("json");

  if (isDemonstrationMode(c)) {
    return c.json(buildDemonstrationQueryResponse(question, c.get("requestId")));
  }

  return c.json(
    {
      error: {
        code: "not_implemented",
        message:
          "Live query execution is not wired yet. Set DEMONSTRATION_MODE=true or unset OPENAI_API_KEY for recorded fixtures.",
        requestId: c.get("requestId"),
      },
    },
    501,
  );
});
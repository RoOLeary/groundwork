import { createMiddleware } from "hono/factory";
import type { ApiBindings } from "../types.ts";

export const requestId = createMiddleware<{ Bindings: ApiBindings; Variables: { requestId: string } }>(
  async (c, next) => {
    const id = crypto.randomUUID();
    c.set("requestId", id);
    c.header("X-Request-Id", id);
    await next();
  },
);
import { Hono } from "hono";
import type { ApiBindings } from "../types.ts";
import { isDemonstrationMode } from "../middleware/demo-mode.ts";

export const healthRoutes = new Hono<{ Bindings: ApiBindings }>().get("/", (c) => {
  const mode = isDemonstrationMode(c) ? "demonstration" : "live";
  return c.json({
    status: "ok",
    mode,
    timestamp: new Date().toISOString(),
    version: c.env.APP_VERSION ?? "0.1.0",
  });
});
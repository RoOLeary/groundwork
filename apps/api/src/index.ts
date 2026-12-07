import { Hono } from "hono";
import { cors } from "hono/cors";
import { requestId } from "./middleware/request-id.ts";
import { documentRoutes } from "./routes/documents.ts";
import { healthRoutes } from "./routes/health.ts";
import { queryRoutes } from "./routes/query.ts";
import type { ApiBindings } from "./types.ts";

const app = new Hono<{ Bindings: ApiBindings; Variables: { requestId: string } }>();

app.use(
  "*",
  cors({
    origin: (origin) => origin ?? "*",
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
  }),
);

app.use("*", requestId);

app.route("/health", healthRoutes);
app.route("/documents", documentRoutes);
app.route("/query", queryRoutes);

app.get("/", (c) =>
  c.json({
    service: "groundwork-api",
    docs: "/health",
  }),
);

export default app;
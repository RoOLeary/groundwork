import type { ApiBindings } from "../types.ts";

export function isDemonstrationMode(c: { env: ApiBindings }): boolean {
  if (c.env.DEMONSTRATION_MODE === "true") return true;
  return !c.env.OPENAI_API_KEY;
}
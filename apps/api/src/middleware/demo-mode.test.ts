import { describe, expect, it } from "vitest";
import type { ApiBindings } from "../types.ts";
import { isDemonstrationMode } from "./demo-mode.ts";

function ctx(bindings: Partial<ApiBindings>) {
  return { env: { APP_VERSION: "test", ...bindings } satisfies ApiBindings };
}

describe("isDemonstrationMode", () => {
  it("returns true when DEMONSTRATION_MODE is true", () => {
    expect(
      isDemonstrationMode(
        ctx({ DEMONSTRATION_MODE: "true", OPENAI_API_KEY: "sk-live" }),
      ),
    ).toBe(true);
  });

  it("returns true when OPENAI_API_KEY is missing", () => {
    expect(isDemonstrationMode(ctx({}))).toBe(true);
  });

  it("returns false when OPENAI_API_KEY is set and demonstration is not forced", () => {
    expect(isDemonstrationMode(ctx({ OPENAI_API_KEY: "sk-live" }))).toBe(false);
  });
});
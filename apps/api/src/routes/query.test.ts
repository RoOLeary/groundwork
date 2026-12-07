import { describe, expect, it } from "vitest";
import app from "../index.ts";

describe("POST /query", () => {
  it("returns a recorded fixture in demonstration mode", async () => {
    const res = await app.request(
      "http://localhost/query",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: "How should we name Git branches?" }),
      },
      { APP_VERSION: "test", DEMONSTRATION_MODE: "true" },
    );

    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      mode: string;
      recorded: boolean;
      answer: string;
    };
    expect(body.mode).toBe("demonstration");
    expect(body.recorded).toBe(true);
    expect(body.answer).toContain("type/short-description");
  });
});
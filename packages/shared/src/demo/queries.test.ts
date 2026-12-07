import { describe, expect, it } from "vitest";
import { buildDemonstrationQueryResponse, matchDemonstrationFixture } from "./queries";

describe("demonstration query fixtures", () => {
  it("matches branch naming questions", () => {
    expect(matchDemonstrationFixture("How should we name Git branches?")?.answer).toContain(
      "type/short-description",
    );
  });

  it("builds a response with request id on the trace", () => {
    const response = buildDemonstrationQueryResponse("code review rules", "req-123");
    expect(response.recorded).toBe(true);
    expect(response.mode).toBe("demonstration");
    expect(response.trace.requestId).toBe("req-123");
    expect(response.citations.length).toBeGreaterThan(0);
  });
});
import { describe, expect, it } from "vitest";
import { DEFAULT_EMBEDDING_DIMENSIONS, PRODUCT } from "./index";

describe("shared constants", () => {
  it("exposes product metadata", () => {
    expect(PRODUCT.name).toBe("Groundwork");
    expect(DEFAULT_EMBEDDING_DIMENSIONS).toBe(1536);
  });
});
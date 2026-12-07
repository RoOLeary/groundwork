import type { Document } from "../schemas/documents";
import { DEMO_DOCUMENT_ID } from "./ids";

export const DEMO_DOCUMENTS: Document[] = [
  {
    id: DEMO_DOCUMENT_ID,
    title: "Northline Systems — Engineering Standards",
    filename: "northline-engineering-standards.md",
    content: "",
    content_hash: "demo-fixture-engineering-standards",
    content_type: "text/markdown",
    status: "indexed",
    metadata: {
      version: "2025-Q2",
      owner: "Platform Engineering",
      classification: "Internal — All engineers",
    },
    created_at: "2025-06-01T08:00:00.000Z",
    updated_at: "2025-06-01T08:00:00.000Z",
  },
];
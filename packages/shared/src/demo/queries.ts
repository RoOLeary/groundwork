import type { DemoSampleQuestion, QueryResponse } from "../schemas/query";
import type { RetrievedChunk } from "../schemas/retrieval";
import {
  DEMO_CHUNK_BRANCH,
  DEMO_CHUNK_CODE_REVIEW,
  DEMO_CHUNK_DEPRECATED,
  DEMO_DOCUMENT_ID,
} from "./ids";

export const DEMO_SAMPLE_QUESTIONS: DemoSampleQuestion[] = [
  {
    id: "code-review",
    label: "Code review",
    question: "What are the code review requirements at Northline?",
  },
  {
    id: "branch-naming",
    label: "Branch naming",
    question: "How should we name Git branches?",
  },
  {
    id: "deprecated-runbook",
    label: "Deprecated runbook",
    question: "Is the 2024 PagerDuty incident runbook still valid?",
  },
];

type FixtureTemplate = Omit<QueryResponse, "requestId" | "question"> & {
  matchers: string[];
};

const handbookTitle = "Northline Systems — Engineering Standards";

const codeReviewChunks: RetrievedChunk[] = [
  {
    chunkId: DEMO_CHUNK_CODE_REVIEW,
    documentId: DEMO_DOCUMENT_ID,
    documentTitle: handbookTitle,
    chunkIndex: 0,
    content:
      "Every production change requires at least one reviewer from the owning squad. Security-sensitive paths (authentication, billing, PII handlers) require review from the Security Champions roster.",
    tokenCount: 38,
    semanticScore: 0.91,
    keywordScore: 0.42,
    hybridScore: 0.88,
    rank: 1,
    includedInContext: true,
  },
];

const branchChunks: RetrievedChunk[] = [
  {
    chunkId: DEMO_CHUNK_BRANCH,
    documentId: DEMO_DOCUMENT_ID,
    documentTitle: handbookTitle,
    chunkIndex: 1,
    content:
      'Use `type/short-description` — for example `feat/retrieval-metrics` or `fix/chunk-overlap`.',
    tokenCount: 22,
    semanticScore: 0.87,
    keywordScore: 0.55,
    hybridScore: 0.84,
    rank: 1,
    includedInContext: true,
  },
];

const deprecatedChunks: RetrievedChunk[] = [
  {
    chunkId: DEMO_CHUNK_DEPRECATED,
    documentId: DEMO_DOCUMENT_ID,
    documentTitle: handbookTitle,
    chunkIndex: 4,
    content:
      "The 2024 incident runbook that referenced PagerDuty project `NS-LEGACY` is retired. Use the process in `incident-response.md`.",
    tokenCount: 28,
    semanticScore: 0.89,
    keywordScore: 0.61,
    hybridScore: 0.86,
    rank: 1,
    includedInContext: true,
  },
];

function traceFor(requestId: string, chunks: RetrievedChunk[]) {
  return {
    requestId,
    stages: [
      { stage: "normalize_query", status: "completed" as const, durationMs: 4 },
      { stage: "embed_query", status: "skipped" as const, durationMs: 0, detail: { reason: "recorded_fixture" } },
      { stage: "retrieve", status: "completed" as const, durationMs: 18, detail: { strategy: "semantic", topK: 8 } },
      { stage: "assemble_context", status: "completed" as const, durationMs: 3 },
      { stage: "generate", status: "skipped" as const, durationMs: 0, detail: { reason: "recorded_fixture" } },
    ],
    retrievedChunks: chunks,
    metadata: { fixture: true, source: "fixtures/documents/northline-engineering-standards.md" },
  };
}

const CODE_REVIEW_FIXTURE: FixtureTemplate = {
    matchers: ["code review", "reviewer", "security champion"],
    mode: "demonstration",
    recorded: true,
    status: "completed",
    answer:
      "Production changes at Northline need at least one reviewer from the owning squad. Paths touching authentication, billing, or PII handlers also need a Security Champions reviewer.",
    citations: [
      {
        chunkId: DEMO_CHUNK_CODE_REVIEW,
        documentTitle: handbookTitle,
        excerpt: codeReviewChunks[0]!.content,
      },
    ],
    trace: traceFor("placeholder", codeReviewChunks),
    model: "gpt-4.1-mini",
    usage: { promptTokens: 412, completionTokens: 68, totalTokens: 480 },
};

const BRANCH_FIXTURE: FixtureTemplate = {
    matchers: ["branch", "git", "naming"],
    mode: "demonstration",
    recorded: true,
    status: "completed",
    answer:
      "Branches use the pattern `type/short-description`, for example `feat/retrieval-metrics` or `fix/chunk-overlap`.",
    citations: [
      {
        chunkId: DEMO_CHUNK_BRANCH,
        documentTitle: handbookTitle,
        excerpt: branchChunks[0]!.content,
      },
    ],
    trace: traceFor("placeholder", branchChunks),
    model: "gpt-4.1-mini",
    usage: { promptTokens: 388, completionTokens: 42, totalTokens: 430 },
};

const DEPRECATED_FIXTURE: FixtureTemplate = {
    matchers: ["pagerduty", "runbook", "2024", "deprecated", "incident"],
    mode: "demonstration",
    recorded: true,
    status: "completed",
    answer:
      "No. The 2024 incident runbook tied to PagerDuty project `NS-LEGACY` is retired. Follow the current process in `incident-response.md` instead.",
    citations: [
      {
        chunkId: DEMO_CHUNK_DEPRECATED,
        documentTitle: handbookTitle,
        excerpt: deprecatedChunks[0]!.content,
      },
    ],
    trace: traceFor("placeholder", deprecatedChunks),
    model: "gpt-4.1-mini",
    usage: { promptTokens: 401, completionTokens: 55, totalTokens: 456 },
};

const FIXTURES: FixtureTemplate[] = [CODE_REVIEW_FIXTURE, BRANCH_FIXTURE, DEPRECATED_FIXTURE];

const FIXTURE_BY_SAMPLE_ID: Record<string, FixtureTemplate> = {
  "code-review": CODE_REVIEW_FIXTURE,
  "branch-naming": BRANCH_FIXTURE,
  "deprecated-runbook": DEPRECATED_FIXTURE,
};

function normalizeQuestion(question: string): string {
  return question.trim().toLowerCase();
}

export function matchDemonstrationFixture(question: string): FixtureTemplate | null {
  const normalized = normalizeQuestion(question);
  if (!normalized) return null;

  for (const sample of DEMO_SAMPLE_QUESTIONS) {
    if (normalizeQuestion(sample.question) === normalized) {
      return FIXTURE_BY_SAMPLE_ID[sample.id] ?? null;
    }
  }

  for (const fixture of FIXTURES) {
    if (fixture.matchers.some((m) => normalized.includes(m))) return fixture;
  }

  return FIXTURES[0] ?? null;
}

export function buildDemonstrationQueryResponse(
  question: string,
  requestId: string,
): QueryResponse {
  const template = matchDemonstrationFixture(question) ?? FIXTURES[0]!;
  const { matchers: _matchers, trace, ...rest } = template;
  return {
    ...rest,
    question: question.trim(),
    requestId,
    trace: {
      ...trace,
      requestId,
    },
  };
}
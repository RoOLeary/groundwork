import { DEMO_SAMPLE_QUESTIONS, type QueryResponse } from "@groundwork/shared";
import { useMutation, useQuery } from "@tanstack/react-query";
import { FlaskConical, Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { fetchHealth, submitQuery } from "@/lib/api";

function ModeBadge({ mode }: { mode: "live" | "demonstration" }) {
  const isDemo = mode === "demonstration";
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-xs uppercase",
        isDemo
          ? "border-amber-600 bg-amber-50 text-amber-950 dark:border-amber-500 dark:bg-amber-950/40 dark:text-amber-100"
          : "border-emerald-700 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100",
      ].join(" ")}
    >
      <FlaskConical className="size-3.5" aria-hidden />
      {isDemo ? "Demonstration" : "Live"}
    </span>
  );
}

function QueryResult({ result }: { result: QueryResponse }) {
  return (
    <div className="space-y-8">
      <section className="border-l-8 border-blp-accent bg-neutral-50 px-5 py-6 dark:bg-neutral-900">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-xl font-bold">Answer</h2>
          {result.recorded ? (
            <span className="border border-amber-600 px-2 py-0.5 font-mono text-xs text-amber-800 uppercase dark:border-amber-500 dark:text-amber-200">
              Recorded fixture
            </span>
          ) : null}
        </div>
        <p className="mt-4 leading-relaxed">{result.answer}</p>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold">Citations</h2>
        <ul className="mt-3 space-y-3">
          {result.citations.map((citation) => (
            <li
              key={citation.chunkId}
              className="border border-blp-border p-4 dark:border-neutral-800"
            >
              <p className="font-mono text-xs text-blp-muted uppercase dark:text-neutral-500">
                {citation.documentTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-blp-muted dark:text-neutral-400">
                {citation.excerpt}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold">Retrieved chunks</h2>
        <ul className="mt-3 space-y-3">
          {result.trace.retrievedChunks.map((chunk) => (
            <li
              key={chunk.chunkId}
              className="border border-blp-border p-4 font-mono text-sm dark:border-neutral-800"
            >
              <div className="flex flex-wrap gap-3 text-xs text-blp-muted uppercase dark:text-neutral-500">
                <span>Rank {chunk.rank}</span>
                <span>Semantic {chunk.semanticScore?.toFixed(2) ?? "—"}</span>
                <span>Hybrid {chunk.hybridScore?.toFixed(2) ?? "—"}</span>
                {chunk.includedInContext ? (
                  <span className="text-blp-accent">In context</span>
                ) : null}
              </div>
              <p className="mt-2 font-sans text-sm leading-relaxed text-blp-ink dark:text-neutral-200">
                {chunk.content}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold">Pipeline trace</h2>
        <ol className="mt-3 space-y-2 border border-blp-border p-4 dark:border-neutral-800">
          {result.trace.stages.map((stage) => (
            <li
              key={stage.stage}
              className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-sm"
            >
              <span>{stage.stage}</span>
              <span className="text-xs text-blp-muted uppercase dark:text-neutral-500">
                {stage.status}
                {stage.durationMs != null ? ` · ${stage.durationMs}ms` : ""}
              </span>
            </li>
          ))}
        </ol>
        {result.usage ? (
          <p className="mt-3 font-mono text-xs text-blp-muted dark:text-neutral-500">
            Tokens — prompt {result.usage.promptTokens}, completion {result.usage.completionTokens}
          </p>
        ) : null}
      </section>
    </div>
  );
}

export function PlaygroundPage() {
  const [question, setQuestion] = useState(DEMO_SAMPLE_QUESTIONS[0]!.question);

  const health = useQuery({ queryKey: ["health"], queryFn: fetchHealth });
  const query = useMutation({ mutationFn: submitQuery });

  const runQuery = () => query.mutate(question.trim());

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <header>
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Playground</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blp-muted dark:text-neutral-400">
            Ask questions against the Northline Systems handbook. In demonstration mode, answers come
            from recorded retrieval and generation fixtures — embeddings and the LLM are not called.
          </p>
        </header>
        {health.data ? <ModeBadge mode={health.data.mode} /> : null}
      </div>

      {health.data?.mode === "live" ? (
        <p className="mt-6 border border-dashed border-blp-border px-4 py-3 text-sm text-blp-muted dark:border-neutral-700">
          The API is in live mode. Query execution is not enabled yet — set{" "}
          <code className="font-mono text-xs">DEMONSTRATION_MODE=true</code> in{" "}
          <code className="font-mono text-xs">.env</code> and restart{" "}
          <code className="font-mono text-xs">pnpm dev:api</code>.
        </p>
      ) : null}

      <div className="mt-8 space-y-4">
        <label className="block">
          <span className="font-mono text-xs tracking-widest text-blp-muted uppercase dark:text-neutral-500">
            Question
          </span>
          <textarea
            className="mt-2 min-h-28 w-full border-2 border-blp-ink bg-white px-3 py-2 text-sm dark:border-neutral-600 dark:bg-neutral-950"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
        </label>

        <div className="flex flex-wrap gap-2">
          {DEMO_SAMPLE_QUESTIONS.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className="border border-blp-border px-3 py-1.5 text-xs tracking-wide uppercase transition-colors hover:border-blp-accent hover:text-blp-accent dark:border-neutral-700"
              onClick={() => setQuestion(sample.question)}
            >
              {sample.label}
            </button>
          ))}
        </div>

        <Button onClick={runQuery} disabled={!question.trim() || query.isPending}>
          {query.isPending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
          Run query
        </Button>

        {query.isError ? (
          <p className="text-sm text-blp-accent" role="alert">
            {query.error instanceof Error ? query.error.message : "Query failed"}
          </p>
        ) : null}
      </div>

      {query.data ? (
        <div className="mt-10 border-t border-blp-border pt-10 dark:border-neutral-800">
          <QueryResult result={query.data} />
        </div>
      ) : null}
    </div>
  );
}
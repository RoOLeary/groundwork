import { PRODUCT } from "@groundwork/shared";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Inspectable retrieval",
    body: "See ranked chunks, scores, and context assembly — not a black-box chat bubble.",
  },
  {
    title: "Grounded generation",
    body: "Answers cite retrieved sources; insufficient evidence is stated explicitly.",
  },
  {
    title: "Evaluation harness",
    body: "Compare semantic, keyword, and hybrid retrieval with standard IR metrics.",
  },
] as const;

export function HomePage() {
  return (
    <article className="mx-auto max-w-4xl">
      <header className="relative mb-12 overflow-clip border-b-8 border-blp-accent bg-blp-ink px-6 py-12 text-white md:px-10">
        <p className="font-mono text-xs tracking-widest text-neutral-400 uppercase">
          {PRODUCT.brandName} portfolio demo
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tighter md:text-6xl">
          {PRODUCT.name}
        </h1>
        <p className="mt-2 text-lg text-neutral-300">{PRODUCT.descriptor}</p>
        <p className="mt-6 max-w-xl text-xl font-semibold text-white">{PRODUCT.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/playground">
            <Button>Open playground</Button>
          </Link>
          <Link to="/architecture">
            <Button variant="secondary" className="border-white text-white hover:text-blp-ink">
              Architecture
            </Button>
          </Link>
        </div>
      </header>

      <section className="mb-12 grid gap-6 md:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="border border-blp-border p-5 dark:border-neutral-800"
          >
            <h2 className="text-lg font-bold">{f.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-blp-muted dark:text-neutral-400">
              {f.body}
            </p>
          </div>
        ))}
      </section>

      <section className="border-l-8 border-blp-accent bg-neutral-50 px-6 py-8 dark:bg-neutral-900">
        <h2 className="font-display text-2xl font-bold">Implementation status</h2>
        <p className="mt-3 text-sm leading-relaxed text-blp-muted dark:text-neutral-400">
          The monorepo scaffold, Busy Little Pixels theming, API shell, shared Zod contracts, and
          database migrations are in place. Ingestion, embeddings, retrieval, generation, and
          evaluation pipelines follow the roadmap in <code className="font-mono text-xs">docs/</code>.
        </p>
      </section>
    </article>
  );
}
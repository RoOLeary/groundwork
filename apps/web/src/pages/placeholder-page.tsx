type Props = {
  title: string;
  description: string;
};

export function PlaceholderPage({ title, description }: Props) {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
      <p className="mt-4 text-blp-muted dark:text-neutral-400">{description}</p>
      <p className="mt-8 rounded border border-dashed border-blp-border px-4 py-8 text-center font-mono text-sm text-blp-muted dark:border-neutral-700">
        Interface wiring in progress — API contracts and shared types are ready.
      </p>
    </div>
  );
}
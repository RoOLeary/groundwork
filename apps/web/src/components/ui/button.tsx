import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary:
    "border-2 border-blp-accent bg-blp-accent text-white hover:border-white hover:bg-white hover:text-blp-ink dark:hover:border-neutral-100 dark:hover:bg-neutral-100 dark:hover:text-neutral-950",
  secondary:
    "border-2 border-blp-ink bg-transparent hover:border-blp-accent hover:text-blp-accent dark:border-neutral-200 dark:hover:border-blp-accent",
  ghost: "border-2 border-transparent hover:border-blp-border dark:hover:border-neutral-700",
} as const;

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium tracking-wide uppercase transition-colors disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
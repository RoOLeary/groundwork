import { PRODUCT } from "@groundwork/shared";
import {
  BookOpen,
  FileStack,
  FlaskConical,
  Home,
  Layers,
  Menu,
  Network,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { BrandMark } from "@/components/layout/brand-mark";

const nav = [
  { to: "/", label: "Overview", icon: Home },
  { to: "/playground", label: "Playground", icon: FlaskConical },
  { to: "/documents", label: "Documents", icon: FileStack },
  { to: "/index", label: "Index", icon: Layers },
  { to: "/evaluations", label: "Evaluations", icon: BookOpen },
  { to: "/architecture", label: "Architecture", icon: Network },
] as const;

function NavItem({
  to,
  label,
  icon: Icon,
  onNavigate,
}: (typeof nav)[number] & { onNavigate?: () => void }) {
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          "flex items-center gap-3 px-3 py-2 text-sm tracking-widest uppercase transition-colors",
          isActive
            ? "border-l-4 border-blp-accent bg-neutral-100 font-semibold text-blp-ink dark:bg-neutral-900 dark:text-white"
            : "border-l-4 border-transparent text-blp-muted hover:text-blp-accent dark:text-neutral-400",
        ].join(" ")
      }
      end={to === "/"}
    >
      <Icon className="size-4 shrink-0" aria-hidden />
      {label}
    </NavLink>
  );
}

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-blp-accent focus:p-2 focus:text-white"
      >
        Skip to content
      </a>

      <header className="flex h-15 items-center justify-between border-b border-blp-ink bg-white px-4 md:hidden dark:border-neutral-700 dark:bg-neutral-950">
        <BrandMark compact />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="border-2 border-blp-ink p-2 dark:border-neutral-200"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      {mobileOpen ? (
        <nav
          className="border-b border-blp-border bg-white md:hidden dark:border-neutral-800 dark:bg-neutral-950"
          aria-label="Mobile"
        >
          {nav.map((item) => (
            <NavItem key={item.to} {...item} onNavigate={() => setMobileOpen(false)} />
          ))}
        </nav>
      ) : null}

      <aside className="hidden w-64 shrink-0 flex-col border-r border-blp-ink bg-white md:flex dark:border-neutral-700 dark:bg-neutral-950">
        <div className="border-b border-blp-border px-4 py-5 dark:border-neutral-800">
          <BrandMark />
          <p className="mt-2 font-mono text-xs text-blp-muted dark:text-neutral-400">
            {PRODUCT.descriptor}
          </p>
        </div>
        <nav className="flex flex-1 flex-col gap-1 py-4" aria-label="Primary">
          {nav.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </nav>
        <footer className="border-t border-blp-border px-4 py-4 text-xs text-blp-muted dark:border-neutral-800 dark:text-neutral-500">
          <a
            href={PRODUCT.brandUrl}
            className="hover:text-blp-accent"
            target="_blank"
            rel="noreferrer"
          >
            {PRODUCT.brandName}
          </a>
          <div className="mt-2 flex items-center justify-between">
            <ThemeToggle />
          </div>
        </footer>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="pointer-events-none hidden h-2 bg-blp-accent md:block" aria-hidden />
        <main id="main" className="flex-1 px-4 py-8 md:px-10 lg:px-12">
          <Outlet />
        </main>
        <footer className="border-t border-blp-border px-4 py-6 text-center text-xs text-blp-muted md:text-left dark:border-neutral-800">
          <span className="font-display font-semibold">{PRODUCT.name}</span> — {PRODUCT.tagline}
        </footer>
      </div>
    </div>
  );
}
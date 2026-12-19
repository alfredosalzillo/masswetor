import Link from "next/link";
import type { ReactNode } from "react";

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#F2C14E" />
      <path d="M12 10h16l6 6-4 5-3-2v11H13V19l-3 2-4-5 6-6Z" fill="#173F35" />
      <path d="M13 25h14" stroke="#C43D4B" strokeWidth="4" />
      <path d="M17 10v5M23 10v5" stroke="#EAF7EF" strokeWidth="2" />
    </svg>
  );
}

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="shell-width header-inner">
          <Link href="/" className="brand" aria-label="Masswetor home">
            <span className="brand-mark">
              <BrandMark />
            </span>
            <span>Masswetor</span>
          </Link>
          <nav className="site-nav" aria-label="Main navigation">
            <Link href="/evaluate/single">Evaluate a sweater</Link>
            <Link href="/competition/new" className="nav-cta">
              Create a competition
            </Link>
          </nav>
        </div>
      </header>
      <main className="app-main">{children}</main>
      <footer className="site-footer">
        <div className="shell-width footer-inner">
          <span>Masswetor</span>
          <span>Christmas sweater evaluator</span>
        </div>
      </footer>
    </div>
  );
}

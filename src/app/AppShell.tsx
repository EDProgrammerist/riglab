import { Preferences } from "./Preferences";
import { useProgress } from "../stores/progressStore";
import type { ReactNode } from "react";
import { Link, NavLink } from "react-router";
export function AppShell({ children }: { children: ReactNode }) {
  const available = useProgress((s) => s.available);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header>
        <div className="wrap topbar">
          <Link className="brand" to="/">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              aria-hidden="true"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            >
              <path d="M16 2 29 9v14l-13 7L3 23V9Zm0 7 7 4v6l-7 4-7-4v-6Z M3 9l6 4m14 0 6-4M16 23v7" />
              <circle cx="16" cy="16" r="2" fill="var(--accent)" />
            </svg>
            RigLab
          </Link>
          <nav aria-label="Primary">
            <NavLink to="/learn/pc-anatomy">Learn</NavLink>
            <NavLink to="/labs">Labs</NavLink>
          </nav>
          <Preferences />
        </div>
      </header>
      {!available && (
        <p role="status" className="wrap">
          Storage unavailable. Changes apply to this session only.
        </p>
      )}
      <main id="main" className="wrap" tabIndex={-1}>
        {children}
      </main>
    </>
  );
}

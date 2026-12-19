import type { ReactNode } from "react";
import { Link, NavLink } from "react-router";
import { useProgress } from "../stores/progressStore";
import { Icon } from "../components/ui/Icon";
import { CourseDrawer } from "../components/navigation/CourseRail";
import { Preferences } from "./Preferences";
import { LessonSearch } from "./LessonSearch";
export function AppShell({ children }: { children: ReactNode }) {
  const available = useProgress((s) => s.available);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header>
        <div className="topbar">
          <CourseDrawer />
          <Link className="brand" to="/">
            <svg
              width="34"
              height="34"
              viewBox="0 0 36 36"
              aria-hidden="true"
              stroke="var(--ink)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            >
              <path d="M3 20l14-7 15 7v6l-14 7-15-7Z" fill="var(--violet)" />
              <path d="M3 20l15 7 14-7M18 27v6M9 16v-5m17 5v-5" fill="none" />
              <path d="M6 8l11-5 12 5v6l-11 6-12-6Z" fill="var(--peach)" />
              <path d="M6 8l12 6 11-6M18 14v6" fill="none" />
            </svg>
            <span>
              Rig<span className="highlight">Lab</span>
            </span>
          </Link>
          <nav aria-label="Primary">
            <NavLink to="/learn">
              <Icon name="book" />
              Learn
            </NavLink>
            <NavLink to="/labs">
              <Icon name="lab" />
              Labs
            </NavLink>
          </nav>
          <LessonSearch />
          <Preferences />
        </div>
      </header>
      {!available && (
        <p role="status" className="notice">
          Storage unavailable. Changes apply to this session only.
        </p>
      )}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
    </>
  );
}

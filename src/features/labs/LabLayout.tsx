import type { ReactNode } from "react";
import { Link } from "react-router";
export function LabLayout({
  title,
  notice,
  diagram,
  children,
}: {
  title: string;
  notice: string;
  diagram: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="labs">
      <Link className="kicker" to="/labs">
        ← Hardware labs
      </Link>
      <h1 className="my-2">{title}</h1>
      <p>{notice}</p>
      <div className="lab-grid">
        <div className="stage">{diagram}</div>
        <div className="lab-controls">{children}</div>
      </div>
    </section>
  );
}

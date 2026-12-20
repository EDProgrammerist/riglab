import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { DiagramViewport } from "../../visuals/DiagramViewport";
import { Link } from "react-router";
export function LabLayout({
  title,
  notice,
  diagram,
  diagramLabel,
  children,
}: {
  title: string;
  notice: string;
  diagram: ReactNode;
  diagramLabel: string;
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  return (
    <section className="labs">
      <Link className="kicker" to="/labs">
        ← Hardware labs
      </Link>
      <h1 className="my-2">{title}</h1>
      <p>{notice}</p>
      <div className="lab-grid">
        <div className="lab-diagram">
          <DiagramViewport
            title={diagramLabel}
            reducedMotion={reducedMotion}
            focusX={480}
            focusY={300}
          >
            {diagram}
          </DiagramViewport>
        </div>
        <div className="lab-controls">{children}</div>
      </div>
    </section>
  );
}

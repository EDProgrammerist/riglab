import { useProgress } from "../../stores/progressStore";
import { useRef } from "react";
import { NavLink } from "react-router";
import { chapters } from "../../content/chapters";
import { lessons } from "../../content";
import { Button } from "../ui/Button";
function Curriculum({ onSelect }: { onSelect?: () => void }) {
  const ids = useProgress((s) => s.data.completedLessonIds);
  return (
    <nav aria-label="Course" className="rail">
      <h2>Curriculum</h2>
      {Object.entries(chapters).map(([id, name]) => (
        <details key={id} open>
          <summary className="kicker">{name}</summary>
          {lessons
            .filter((l) => l.chapter === id)
            .map((l) => (
              <NavLink
                data-done={ids.includes(l.id)}
                aria-description={ids.includes(l.id) ? "Completed" : undefined}
                key={l.id}
                to={"/learn/" + l.id}
                onClick={onSelect}
              >
                {l.title}
              </NavLink>
            ))}
        </details>
      ))}
      <p className="muted mt-4">
        {ids.length} of {lessons.length} lessons complete
      </p>
      <progress
        aria-label="Lessons completed"
        value={ids.length}
        max={lessons.length}
      />
    </nav>
  );
}
export function CourseRail() {
  const drawer = useRef<HTMLDialogElement>(null);
  function close() {
    drawer.current?.close();
  }
  return (
    <>
      <aside className="desktop">
        <Curriculum />
      </aside>
      <div className="compact">
        <Button
          aria-haspopup="dialog"
          onClick={() => drawer.current?.showModal()}
        >
          Curriculum
        </Button>
        <dialog aria-label="Curriculum" ref={drawer}>
          <Button onClick={close}>Close</Button>
          <Curriculum onSelect={close} />
        </dialog>
      </div>
    </>
  );
}

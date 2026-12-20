import { useRef } from "react";
import { NavLink, useLocation } from "react-router";
import { useProgress } from "../../stores/progressStore";
import { chapters } from "../../content/chapters";
import { lessons } from "../../content";
import { Icon } from "../ui/Icon";
export function CourseRail({ onSelect }: { onSelect?: () => void }) {
  const ids = useProgress((s) => s.data.completedLessonIds);
  const { pathname } = useLocation();
  return (
    <nav aria-label="Course" className="rail">
      <h2>
        <Icon name="folder" />
        Course<small>{lessons.length} lessons</small>
      </h2>
      {Object.entries(chapters).map(([id, name], i) => {
        const group = lessons.filter((l) => l.chapter === id);
        return (
          <details
            key={id}
            open={group.some((l) => pathname === "/learn/" + l.id)}
          >
            <summary>
              <Icon name="folder" />0{i + 1}. {name}
              <small>
                {group.filter((l) => ids.includes(l.id)).length}/{group.length}
              </small>
            </summary>
            {group.map((l) => (
              <NavLink
                key={l.id}
                to={"/learn/" + l.id}
                onClick={onSelect}
                aria-description={ids.includes(l.id) ? "Completed" : undefined}
              >
                {ids.includes(l.id) ? (
                  <span aria-hidden="true">✓</span>
                ) : (
                  <Icon name="file" />
                )}
                {l.title}
              </NavLink>
            ))}
          </details>
        );
      })}
      <div className="rail-progress">
        <span>Completed</span>
        <progress
          aria-label="Lessons completed"
          value={ids.length}
          max={lessons.length}
        />
        {ids.length} / {lessons.length}
      </div>
    </nav>
  );
}
export function CourseDrawer() {
  const drawer = useRef<HTMLDialogElement>(null);
  function close() {
    drawer.current?.close();
  }
  return (
    <div className="compact">
      <button
        aria-label="Curriculum"
        aria-haspopup="dialog"
        onClick={() => drawer.current?.showModal()}
      >
        <Icon name="menu" />
      </button>
      <dialog aria-label="Curriculum" ref={drawer}>
        <div className="flex justify-between items-center">
          <NavLink to="/learn" onClick={close}>
            Learn
          </NavLink>
          <NavLink to="/labs" onClick={close}>
            Labs
          </NavLink>
          <button onClick={close}>Close</button>
        </div>
        <CourseRail onSelect={close} />
      </dialog>
    </div>
  );
}

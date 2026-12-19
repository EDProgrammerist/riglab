import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { lessons } from "../content";
import { Icon } from "../components/ui/Icon";
export function LessonSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  function open() {
    dialog.current?.showModal();
  }
  function close() {
    dialog.current?.close();
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault();
        open();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  const results = lessons.filter((l) =>
    [l.title, l.summary, ...l.steps.flatMap((s) => [s.title, s.explanation])]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <button
        className="search"
        aria-keyshortcuts="Control+k Meta+k"
        onClick={open}
      >
        <Icon name="search" />
        <span>Search lessons and concepts</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search lessons"
        onClose={() => setQuery("")}
      >
        <div className="flex gap-2 mb-4">
          <input
            type="search"
            placeholder="Search lessons"
            aria-label="Search lessons"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={close}>Close</button>
        </div>
        {results.length ? (
          results.map((l) => (
            <Link key={l.id} onClick={close} to={"/learn/" + l.id}>
              {l.title}
            </Link>
          ))
        ) : (
          <p role="status">No lessons found. Try a part name.</p>
        )}
      </dialog>
    </>
  );
}

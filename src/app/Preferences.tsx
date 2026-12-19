import { Icon } from "../components/ui/Icon";
import { useRef, useState, useLayoutEffect } from "react";
import { useProgress } from "../stores/progressStore";
import { lessons } from "../content";
import { Button } from "../components/ui/Button";
function Progress() {
  const { data, resetProgress } = useProgress();
  const [confirming, setConfirming] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const count = data.completedLessonIds.length;
  return (
    <>
      <Button onClick={() => dialog.current?.showModal()}>
        <span>Progress</span> {count}/{lessons.length}
      </Button>
      <dialog
        aria-label="Course progress"
        ref={dialog}
        onClose={() => setConfirming(false)}
      >
        <h2>{confirming ? "Clear completed lessons?" : "Course progress"}</h2>
        <p className="my-4">
          {count} of {lessons.length} lessons complete
        </p>
        <div className="flex gap-2">
          <Button onClick={() => dialog.current?.close()}>
            {confirming ? "Cancel" : "Close"}
          </Button>
          {confirming ? (
            <Button
              onClick={() => {
                resetProgress();
                dialog.current?.close();
              }}
            >
              Confirm reset
            </Button>
          ) : (
            <Button disabled={!count} onClick={() => setConfirming(true)}>
              Reset progress
            </Button>
          )}
        </div>
      </dialog>
    </>
  );
}
export function Preferences() {
  const {
    data: { theme },
    setTheme,
  } = useProgress();
  useLayoutEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    function sync() {
      document.documentElement.dataset.theme =
        theme === "system" ? (media?.matches ? "dark" : "light") : theme;
    }
    sync();
    media?.addEventListener("change", sync);
    return () => media?.removeEventListener("change", sync);
  }, [theme]);
  return (
    <div className="preferences">
      <Progress />
      <div className="theme">
        <Icon name="moon" />
        <select
          aria-label="Theme"
          value={theme}
          onChange={(e) => {
            const value = e.target.value;
            if (value === "dark" || value === "light" || value === "system")
              setTheme(value);
          }}
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
    </div>
  );
}

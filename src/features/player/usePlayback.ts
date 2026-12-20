import {
  useReducer,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import type { Lesson } from "../../content/types";
import {
  initial,
  reducePlayer,
  type PlayerAction,
  type PlayerState,
} from "./playerReducer";
export function usePlayback(lesson: Lesson) {
  const [state, dispatch] = useReducer(
    (s: PlayerState, a: PlayerAction) =>
      reducePlayer(s, a, lesson.steps.length),
    initial,
  );
  const { index, playing, paused } = state;
  const duration = lesson.steps[index].durationMs;
  const saved = useRef<number | null>(null);
  const [seconds, setSeconds] = useState<number | null>(null);
  if (!playing && !paused && seconds !== null) setSeconds(null);
  useEffect(() => {
    if (!playing && !paused) saved.current = null;
    if (!playing) return;
    function check() {
      if (document.hidden) dispatch({ type: "PAUSE" });
    }
    document.addEventListener("visibilitychange", check);
    check();
    const interval = saved.current ?? duration;
    const deadline = performance.now() + interval;
    function update() {
      const remaining = Math.ceil(deadline - performance.now());
      if (remaining <= 0) {
        setSeconds(null);
        dispatch({ type: "TICK" });
        return;
      }
      setSeconds(Math.ceil(remaining / 1000));
      timer = window.setTimeout(update, remaining % 1000 || 1000);
    }
    let timer = window.setTimeout(update, interval % 1000 || 1000);
    return () => {
      window.clearTimeout(timer);
      const left = deadline - performance.now();
      saved.current = left > 0 ? left : null;
      document.removeEventListener("visibilitychange", check);
    };
  }, [duration, index, playing, paused]);
  function shortcut(e: KeyboardEvent) {
    if (
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      !(e.target instanceof HTMLElement) ||
      e.target.closest(
        "input,textarea,select,dialog,[contenteditable],[data-zoom=true]",
      )
    )
      return;
    switch (e.key.toLowerCase()) {
      case "arrowleft":
        dispatch({ type: "PREVIOUS" });
        break;
      case "arrowright":
        dispatch({ type: "NEXT" });
        break;
      case "r":
        dispatch({ type: "REPLAY" });
        break;
      case " ":
        if (e.target.closest("button,a")) return;
        if (!e.repeat) dispatch({ type: playing ? "PAUSE" : "PLAY" });
        break;
      default:
        return;
    }
    e.preventDefault();
  }
  return {
    state,
    dispatch,
    shortcut,
    secondsLeft: seconds ?? Math.ceil(duration / 1000),
  };
}

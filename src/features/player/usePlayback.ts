import { useReducer, useEffect, type KeyboardEvent } from "react";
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
  const { index, playing } = state;
  const duration = lesson.steps[index].durationMs;
  useEffect(() => {
    if (!playing) return;
    function check() {
      if (document.hidden) dispatch({ type: "PAUSE" });
    }
    document.addEventListener("visibilitychange", check);
    check();
    const timer = window.setTimeout(() => dispatch({ type: "TICK" }), duration);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [duration, index, playing]);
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
  return { state, dispatch, shortcut };
}

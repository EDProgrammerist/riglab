import { CompletionAction } from "../course/CompletionAction";
import { useReducedMotion } from "motion/react";
import type { Lesson } from "../../content/types";
import { usePlayback } from "./usePlayback";
import { PlayerControls } from "./PlayerControls";
import { LessonNotebook } from "../course/LessonNotebook";
export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const { state, dispatch, shortcut } = usePlayback(lesson);
  const step = lesson.steps[state.index];
  const reducedMotion = useReducedMotion() ?? false;
  return (
    <>
      <section
        aria-label="Lesson playback"
        className="player"
        tabIndex={0}
        onKeyDown={shortcut}
      >
        <div className="stage-head kicker">
          <span>Workbench</span>
          <span>
            Step {state.index + 1} / {lesson.steps.length}
          </span>
        </div>
        <div className="stage" data-motion={reducedMotion ? "reduced" : "full"}>
          {step.diagramDescription}
        </div>
        <PlayerControls
          steps={lesson.steps}
          state={state}
          dispatch={dispatch}
        />
      </section>
      <div className="sr-only" aria-live={state.playing ? "off" : "polite"}>
        {step.title}
      </div>
      <LessonNotebook
        step={step}
        sources={lesson.sources}
        takeaways={lesson.takeaways}
      />
      {state.index === lesson.steps.length - 1 && (
        <CompletionAction id={lesson.id} />
      )}
    </>
  );
}

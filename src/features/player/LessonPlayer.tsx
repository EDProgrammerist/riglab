import { useReducedMotion } from "motion/react";
import { SceneStage } from "../../visuals/SceneStage";
import type { Lesson } from "../../content/types";
import { chapters } from "../../content/chapters";
import { lessons } from "../../content";
import { Icon } from "../../components/ui/Icon";
import { usePlayback } from "./usePlayback";
import { PlayerControls, Timeline, Transport } from "./PlayerControls";
import { LessonNotebook } from "../course/LessonNotebook";
function LessonHeader({ lesson }: { lesson: Lesson }) {
  const group = lessons.filter((l) => l.chapter === lesson.chapter);
  return (
    <div className="lesson-head">
      <div className="breadcrumb">
        0{Object.keys(chapters).indexOf(lesson.chapter) + 1}.{" "}
        {chapters[lesson.chapter]} / Lesson{" "}
        {group.findIndex((l) => l.id === lesson.id) + 1} of {group.length}
      </div>
      <div className="title-row">
        <h1>{lesson.title}</h1>
        <div className="badges">
          <span>
            <Icon name="clock" />
            {lesson.estimatedMinutes} min
          </span>
          <span>
            <Icon name="bars" />
            Beginner
          </span>
          <span>
            <Icon name="list" />
            {lesson.steps.length} steps
          </span>
        </div>
      </div>
      <p>{lesson.summary}</p>
    </div>
  );
}
export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const { state, dispatch, shortcut, secondsLeft } = usePlayback(lesson);
  const step = lesson.steps[state.index];
  const reducedMotion = useReducedMotion() ?? false;
  const controls = { steps: lesson.steps, state, dispatch };
  return (
    <section
      aria-label="Lesson playback"
      className="player"
      data-paused={state.paused}
      tabIndex={0}
      onKeyDown={shortcut}
    >
      <article className="paper workbench">
        <LessonHeader lesson={lesson} />
        <div className="canvas">
          <div className="readout">
            <Icon name="file" />
            {step.title}
          </div>
          <Transport {...controls} />
          <SceneStage
            step={step}
            reducedMotion={reducedMotion}
            playing={state.playing}
            paused={state.paused}
          />
        </div>
        <Timeline {...controls} secondsLeft={secondsLeft} />
      </article>
      <div className="sr-only" aria-live={state.playing ? "off" : "polite"}>
        {step.title}
      </div>
      <LessonNotebook lesson={lesson} index={state.index}>
        <PlayerControls {...controls} />
      </LessonNotebook>
    </section>
  );
}

import type { Dispatch } from "react";
import type { LessonStep } from "../../content/types";
import { Icon } from "../../components/ui/Icon";
import type { PlayerAction, PlayerState } from "./playerReducer";
type Controls = {
  steps: readonly LessonStep[];
  state: PlayerState;
  dispatch: Dispatch<PlayerAction>;
};
export function Transport({
  steps,
  state: { index, playing },
  dispatch,
}: Controls) {
  return (
    <div className="transport">
      <button aria-label="Replay" onClick={() => dispatch({ type: "REPLAY" })}>
        <Icon name="replay" />
        <span>Replay</span>
      </button>
      <button
        aria-label={playing ? "Pause" : "Play"}
        disabled={index === steps.length - 1}
        onClick={() => dispatch({ type: playing ? "PAUSE" : "PLAY" })}
      >
        <Icon name={playing ? "pause" : "play"} />
        <span>{playing ? "Pause" : "Play"}</span>
      </button>
    </div>
  );
}
export function Timeline({
  steps,
  state: { index, playing, paused },
  dispatch,
  secondsLeft,
}: Controls & { secondsLeft: number }) {
  const active = playing || paused;
  return (
    <div className="timeline">
      <div className="row">
        <h2 className="kicker">In this lesson</h2>
        <small>
          {active && (
            <>
              <span role="timer">
                {paused ? "Paused · " : "Next in "}
                {secondsLeft}s
              </span>{" "}
              ·{" "}
            </>
          )}
          Step {index + 1} of {steps.length}
        </small>
      </div>
      <div className="steps" data-active={active}>
        {steps.map((step, i) => (
          <button
            key={step.id}
            aria-label={step.title}
            title={step.title}
            aria-current={index === i ? "step" : undefined}
            data-past={i < index || undefined}
            style={
              active && i === index
                ? { animationDuration: step.durationMs + "ms" }
                : undefined
            }
            onClick={() => dispatch({ type: "GOTO", index: i })}
          >
            <b aria-hidden="true" data-number={i + 1} />
            <span>{step.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
export function PlayerControls({
  steps,
  state: { index },
  dispatch,
}: Controls) {
  const next = steps[index + 1];
  return (
    <div className="navigation">
      <div className="actions">
        <button
          aria-label="Previous"
          disabled={!index}
          onClick={() => dispatch({ type: "PREVIOUS" })}
        >
          <span aria-hidden="true" className="back-arrow" /> Previous
        </button>
        <button
          className="primary"
          disabled={!next}
          onClick={() => dispatch({ type: "NEXT" })}
        >
          Next{next && <span> · {next.title}</span>}{" "}
          <b aria-hidden="true" className="forward-arrow" />
        </button>
      </div>
      <small>
        <kbd>←</kbd> <kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd>{" "}
        play
      </small>
    </div>
  );
}

import type { Dispatch } from "react";
import type { LessonStep } from "../../content/types";
import { Button } from "../../components/ui/Button";
import type { PlayerAction, PlayerState } from "./playerReducer";
export function PlayerControls({
  steps,
  state: { index, playing },
  dispatch,
}: {
  steps: readonly LessonStep[];
  state: PlayerState;
  dispatch: Dispatch<PlayerAction>;
}) {
  const last = index === steps.length - 1;
  return (
    <>
      <div className="transport">
        <Button
          disabled={!index}
          onClick={() => dispatch({ type: "PREVIOUS" })}
        >
          Previous
        </Button>
        <Button
          className="primary"
          disabled={last}
          onClick={() => dispatch({ type: playing ? "PAUSE" : "PLAY" })}
        >
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"} </span>
          {playing ? "Pause" : "Play"}
        </Button>
        <Button disabled={last} onClick={() => dispatch({ type: "NEXT" })}>
          Next
        </Button>
        <Button onClick={() => dispatch({ type: "REPLAY" })}>Replay</Button>
        <small className="muted">
          ← → Step · Space Play / pause · R Replay
        </small>
      </div>
      <div className="steps">
        {steps.map((step, i) => (
          <Button
            key={step.id}
            aria-current={index === i ? "step" : undefined}
            onClick={() => dispatch({ type: "GOTO", index: i })}
          >
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")} </span>
            {step.title}
          </Button>
        ))}
      </div>
    </>
  );
}

import { useState } from "react";
import type { LessonStep } from "../content/types";
import { frameFor } from "./camera";
import { DiagramViewport } from "./DiagramViewport";
import { resolveScene } from "./sceneRegistry";

import { Button } from "../components/ui/Button";
export function SceneStage({
  step,
  reducedMotion,
}: {
  step: Omit<LessonStep, "scene"> & { scene: string };
  reducedMotion: boolean;
}) {
  const frame = frameFor(step.scene, step.variant);
  const [seated, setSeated] = useState(false);
  if (seated && !step.seatedDescription) setSeated(false);
  const description =
    seated && step.seatedDescription
      ? step.seatedDescription
      : step.diagramDescription;
  const Scene = resolveScene(step.scene, step.variant);
  if (!Scene)
    return (
      <div className="p-4">
        <strong>Diagram unavailable</strong>
        <p>{step.diagramDescription}</p>
      </div>
    );
  return (
    <DiagramViewport
      title={step.title}
      description={description}
      reducedMotion={reducedMotion}
      focusX={frame.focusX}
      focusY={frame.focusY}
      action={
        step.seatedDescription && (
          <Button className="compare-parts" onClick={() => setSeated(!seated)}>
            {seated ? "Lift parts" : "Seat parts"}
          </Button>
        )
      }
    >
      <g
        className={reducedMotion ? undefined : "lesson-camera"}
        transform={frame.transform}
      >
        <Scene
          variant={step.variant}
          description={description}
          seated={seated}
          reducedMotion={reducedMotion}
        />
      </g>
    </DiagramViewport>
  );
}

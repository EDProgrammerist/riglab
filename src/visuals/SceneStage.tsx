import { Suspense, useId, useState } from "react";
import type { LessonStep } from "../content/types";
import { frameFor } from "./camera";
import { useDiagramZoom } from "./useDiagramZoom";
import { resolveScene } from "./sceneRegistry";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
export function SceneStage({
  step,
  reducedMotion,
}: {
  step: Omit<LessonStep, "scene"> & { scene: string };
  reducedMotion: boolean;
}) {
  const id = useId();
  const frame = frameFor(step.scene, step.variant);
  const { viewport, drawing, bridge, zoom, toggleZoom } = useDiagramZoom(
    frame.focusX,
    frame.focusY,
    reducedMotion,
  );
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
    <>
      <div
        ref={viewport}
        className="stage"
        data-zoom={zoom}
        tabIndex={zoom ? 0 : undefined}
        role="group"
        aria-label="Diagram viewport"
      >
        <Suspense fallback={<p role="status">Loading diagram…</p>}>
          <svg
            ref={drawing}
            role="img"
            aria-labelledby={id + "t"}
            aria-describedby={id + "d"}
            viewBox="0 0 960 600"
          >
            <title id={id + "t"}>{step.title}</title>
            <desc id={id + "d"}>{description}</desc>
            <g ref={bridge}>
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
            </g>
          </svg>
        </Suspense>
      </div>
      <div className="caption">
        <span>
          <i />
          Simplified schematic
        </span>
        {step.seatedDescription && (
          <Button className="compare-parts" onClick={() => setSeated(!seated)}>
            {seated ? "Lift parts" : "Seat parts"}
          </Button>
        )}
        <Button
          aria-label={zoom ? "Fit diagram" : "Zoom in"}
          aria-pressed={zoom}
          onClick={toggleZoom}
        >
          <Icon name="zoom" />
        </Button>
      </div>
    </>
  );
}

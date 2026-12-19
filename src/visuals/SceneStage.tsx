import { Suspense, useId, useState } from "react";
import type { LessonStep } from "../content/types";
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
  const [zoom, setZoom] = useState(false);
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
        className="stage"
        data-zoom={zoom}
        tabIndex={zoom ? 0 : undefined}
        role="group"
        aria-label="Diagram viewport"
      >
        <Suspense fallback={<p role="status">Loading diagram…</p>}>
          <svg
            role="img"
            aria-labelledby={id + "t"}
            aria-describedby={id + "d"}
            viewBox="0 0 960 600"
          >
            <title id={id + "t"}>{step.title}</title>
            <desc id={id + "d"}>{step.diagramDescription}</desc>
            <Scene
              variant={step.variant}
              description={step.diagramDescription}
              reducedMotion={reducedMotion}
            />
          </svg>
        </Suspense>
      </div>
      <div className="caption">
        <span>
          <i />
          Simplified schematic
        </span>
        <Button
          aria-label={zoom ? "Fit diagram" : "Zoom in"}
          aria-pressed={zoom}
          onClick={() => setZoom(!zoom)}
        >
          <Icon name="zoom" />
        </Button>
      </div>
    </>
  );
}

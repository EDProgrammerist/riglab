import { Suspense, useId, type ReactNode } from "react";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
import { useDiagramZoom } from "./useDiagramZoom";

interface DiagramViewportProps {
  title: string;
  description?: string;
  reducedMotion: boolean;
  focusX: number;
  focusY: number;
  action?: ReactNode;
  children: ReactNode;
}

export function DiagramViewport({
  title,
  description,
  reducedMotion,
  focusX,
  focusY,
  action,
  children,
}: DiagramViewportProps) {
  const id = useId();
  const { viewport, drawing, bridge, zoom, toggleZoom } = useDiagramZoom(
    focusX,
    focusY,
    reducedMotion,
  );
  const zoomLabel = zoom ? "Fit diagram" : "Zoom in";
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
            aria-describedby={description ? id + "d" : undefined}
            viewBox="0 0 960 600"
          >
            <title id={id + "t"}>{title}</title>
            {description && <desc id={id + "d"}>{description}</desc>}
            <g ref={bridge}>{children}</g>
          </svg>
        </Suspense>
      </div>
      <div className="caption">
        <span>
          <i />
          {zoom ? "Scroll to pan" : "Simplified schematic"}
        </span>
        {action}
        <Button
          className="zoom-control"
          aria-label={zoomLabel}
          aria-pressed={zoom}
          onClick={toggleZoom}
        >
          <Icon name={zoom ? "fit" : "zoom"} />
          <span>{zoomLabel}</span>
        </Button>
      </div>
    </>
  );
}

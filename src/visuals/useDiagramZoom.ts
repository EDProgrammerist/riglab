import { useLayoutEffect, useRef, useState } from "react";

export function useDiagramZoom(
  focusX: number,
  focusY: number,
  reducedMotion: boolean,
) {
  const viewport = useRef<HTMLDivElement>(null);
  const drawing = useRef<SVGSVGElement>(null);
  const bridge = useRef<SVGGElement>(null);
  const previous = useRef<DOMMatrix | null>(null);
  const [zoom, setZoom] = useState(false);

  function toggleZoom() {
    previous.current = bridge.current?.getScreenCTM() ?? null;
    setZoom(!zoom);
  }

  useLayoutEffect(() => {
    const container = viewport.current,
      svg = drawing.current,
      group = bridge.current;
    const from = previous.current;
    previous.current = null;
    if (!container || !svg || !group) return;
    if (zoom) {
      const box = svg.getBoundingClientRect();
      container.scrollTo({
        left: (box.width * focusX) / 960 - container.clientWidth / 2,
        top: (box.height * focusY) / 600 - container.clientHeight / 2,
        behavior: reducedMotion || from ? "instant" : "smooth",
      });
    }
    if (!from || reducedMotion) return;
    // Bridge native layout changes in SVG units, including any manual pan.
    const to = svg.getScreenCTM();
    if (!to?.a) return;
    const x = (from.e - to.e) / to.a,
      y = (from.f - to.f) / to.a;
    const animation = group.animate(
      [
        { transform: `translate(${x}px,${y}px) scale(${from.a / to.a})` },
        { transform: "none" },
      ],
      { duration: zoom ? 420 : 360, easing: "cubic-bezier(.32,0,.18,1)" },
    );
    return () => animation.cancel();
  }, [zoom, focusX, focusY, reducedMotion]);
  return { viewport, drawing, bridge, zoom, toggleZoom };
}

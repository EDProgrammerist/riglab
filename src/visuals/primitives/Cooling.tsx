import { Case } from "./Case";
import { Chip, GraphicsCard, Slab } from "./Hardware";
import { Flow } from "./Annotations";
import { Label } from "./Diagram";
export function Cooling({
  front,
  top,
  rear,
  heat,
  fins,
  reducedMotion,
}: {
  front: boolean;
  top: boolean;
  rear: boolean;
  heat: boolean;
  fins: boolean;
  reducedMotion: boolean;
}) {
  return (
    <>
      <g transform="matrix(.88 .17 0 .85 255 134)">
        <Case />
        <g transform="translate(127 112)">
          <Chip />
        </g>
        <g transform="translate(50 242)">
          <GraphicsCard />
        </g>
        {fins && (
          <Slab x={95} y={72} w={135} h={108} d={13} fill="var(--steel)">
            {Array.from({ length: 11 }, (_, i) => (
              <rect key={i} x={6 + i * 12} y="5" width="5" height="98" />
            ))}
          </Slab>
        )}
        {heat &&
          [111, 148, 185].map((x) => (
            <path
              key={x}
              d={`M${x} 96q-20-15 0-30t0-30M${x + 75} 240q-20-15 0-30t0-30`}
              stroke="var(--warning)"
              strokeWidth="6"
              fill="none"
            />
          ))}
      </g>
      {front && (
        <g aria-label="Front intake arrow">
          <Label x={788} y={257}>
            Intake
          </Label>
          <Flow
            path="M853 302H498"
            color="var(--intake)"
            reducedMotion={reducedMotion}
          />
        </g>
      )}
      {top && (
        <g aria-label="Top exhaust arrow">
          <Label x={587} y={79}>
            Exhaust
          </Label>
          <Flow
            path="M482 256V58"
            color="var(--warning)"
            reducedMotion={reducedMotion}
          />
        </g>
      )}
      {rear && (
        <g aria-label="Rear exhaust arrow">
          <Label x={147} y={175}>
            Exhaust
          </Label>
          <Flow
            path="M384 242Q333 209 260 211H65"
            color="var(--warning)"
            reducedMotion={reducedMotion}
          />
        </g>
      )}
    </>
  );
}

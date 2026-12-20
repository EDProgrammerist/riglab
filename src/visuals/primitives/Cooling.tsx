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
      <g className="bench" transform="matrix(.88 .17 0 .85 255 134)">
        <g className={front ? "ventilating" : undefined}>
          <Case />
        </g>
        <Slab x={38} y={32} w={293} h={298} d={7} fill="var(--board)">
          <path
            d="M38 13v74l30 30h90l36 36h57M28 13v78l36 36h90l36 36h61M18 13v82l42 42h90l36 36h65"
            stroke="var(--outline)"
            opacity=".48"
            fill="none"
            strokeWidth="2"
          />
          <rect x="71" y="63" width="107" height="105" rx="6" />
          {[213, 240].map((x) => (
            <rect key={x} x={x} y="28" width="17" height="121" rx="3" />
          ))}
        </Slab>
        <g transform="translate(127 112)">
          <Chip />
        </g>
        <g transform="translate(50 242)">
          <GraphicsCard />
        </g>
        {fins && (
          <g className="sink">
            <Slab x={95} y={72} w={135} h={108} d={13} fill="var(--steel)">
              {Array.from({ length: 11 }, (_, i) => (
                <rect key={i} x={6 + i * 12} y="5" width="5" height="98" />
              ))}
            </Slab>
          </g>
        )}
        {heat &&
          [111, 148, 185].map((x) => (
            <path
              key={x}
              className="heat-line"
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
            path="M853 302H678Q615 302 570 293T481 286"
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
            delayMs={front ? 620 : 240}
            path="M460 263Q482 236 482 192V58"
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
            delayMs={front ? 710 : 320}
            path="M384 242Q333 209 260 211H65"
            color="var(--warning)"
            reducedMotion={reducedMotion}
          />
        </g>
      )}
    </>
  );
}

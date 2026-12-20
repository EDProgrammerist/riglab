import { motion } from "motion/react";
import { Mainboard } from "../primitives/Mainboard";
import { Chip, Drive, MemoryStick } from "../primitives/Hardware";
import { Label } from "../primitives/Diagram";

const projection = "matrix(1 .42 -.85 .46 425 202)";
const parts = [
  {
    label: "CPU",
    x: 123,
    y: 52,
    lift: 164,
    anchorX: 504,
    anchorY: 278,
    textX: 322,
    textY: 100,
    shape: <Chip />,
  },
  {
    label: "RAM",
    x: 305,
    y: 44,
    lift: 162,
    anchorX: 751,
    anchorY: 381,
    textX: 848,
    textY: 181,
    shape: (
      <>
        <MemoryStick />
        <g transform="translate(60 0)">
          <MemoryStick />
        </g>
      </>
    ),
  },
  {
    label: "M.2 SSD",
    x: 88,
    y: 180,
    lift: 114,
    anchorX: 354,
    anchorY: 325,
    textX: 154,
    textY: 202,
    shape: <Drive />,
  },
];

export function BoardComparison({
  seated,
  reducedMotion,
}: {
  seated: boolean;
  reducedMotion: boolean;
}) {
  return (
    <>
      <g className="bench" transform={projection}>
        <Mainboard />
      </g>
      {parts.map(
        (
          { label, x, y, lift, anchorX, anchorY, textX, textY, shape },
          index,
        ) => {
          const offset = seated ? 0 : -lift;
          const endX = textX + (textX < anchorX ? 64 : -38);
          return (
            <g key={label}>
              {!seated && (
                <path
                  d={`M${anchorX} ${anchorY}v${-lift}`}
                  stroke="var(--ink)"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />
              )}
              <motion.g
                initial={reducedMotion ? false : { y: 0 }}
                animate={{ y: offset }}
                transition={{
                  duration: reducedMotion ? 0 : 0.46,
                  delay: reducedMotion ? 0 : index * 0.065,
                  ease: "easeInOut",
                }}
              >
                <g transform={projection}>
                  <g transform={`translate(${x} ${y})`}>{shape}</g>
                </g>
              </motion.g>
              {!seated && (
                <g className="leader callout">
                  <path
                    d={`M${anchorX} ${anchorY - lift}L${(endX + anchorX) / 2} ${textY - 7}H${endX}`}
                    stroke="var(--ink)"
                    strokeWidth="2"
                    fill="none"
                  />
                  <circle
                    cx={anchorX}
                    cy={anchorY - lift}
                    r="4"
                    fill="var(--ink)"
                  />
                  <Label x={textX} y={textY}>
                    {label}
                  </Label>
                </g>
              )}
            </g>
          );
        },
      )}
      {seated && (
        <Label x={480} y={118}>
          CPU · RAM · M.2 SSD
        </Label>
      )}
    </>
  );
}

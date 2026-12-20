import type { SceneProps } from "../types";
import { Mainboard, BoardParts } from "../primitives/Mainboard";
import { Callout } from "../primitives/Annotations";
const points = [
  {
    label: "Socket",
    x: 402,
    y: 190,
    right: false,
    level: 118,
    part: "cpu-socket",
  },
  {
    label: "DIMM",
    x: 609,
    y: 225,
    right: true,
    level: 152,
    part: "memory-slots",
  },
  { label: "M.2", x: 315, y: 288, right: false, level: 280, part: "storage" },
  {
    label: "PCIe",
    x: 311,
    y: 338,
    right: false,
    level: 438,
    part: "expansion",
  },
];
export default function MotherboardScene({
  variant,
  reducedMotion,
}: SceneProps) {
  const review = variant === "review";
  return (
    <>
      <g className="bench" transform="matrix(1 .19 -.16 1 256 78)">
        <Mainboard />
        <BoardParts
          parts={review ? points.map((p) => p.part) : [variant]}
          reducedMotion={reducedMotion}
        />
      </g>
      {points
        .filter((p) => review || variant === "board-map" || p.part === variant)
        .map((p) => (
          <Callout
            key={variant + p.label}
            {...p}
            label={
              review
                ? ({ Socket: "CPU", DIMM: "RAM", "M.2": "SSD", PCIe: "GPU" }[
                    p.label
                  ] ?? p.label)
                : p.label
            }
          />
        ))}
    </>
  );
}

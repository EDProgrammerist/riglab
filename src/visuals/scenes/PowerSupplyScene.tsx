import type { SceneProps } from "../types";
import { Supply } from "../primitives/Hardware";
import { Label, Unit } from "../primitives/Diagram";
import { Flow } from "../primitives/Annotations";
export default function PowerSupplyScene({
  variant,
  reducedMotion,
}: SceneProps) {
  const branches = ["power-paths", "capacity", "review"].includes(variant);
  const capacity = variant === "capacity" || variant === "review";
  return (
    <>
      <Label x={152} y={192}>
        AC input
      </Label>
      <path
        d="M60 263q25-80 50 0t50 0t50 0t50 0"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="5"
      />
      <g transform="translate(284 218) scale(1.32)">
        <Supply />
      </g>
      {variant !== "power-source" && (
        <>
          <Label x={594} y={209}>
            DC
          </Label>
          <Flow
            path="M530 263H674"
            color="var(--accent)"
            reducedMotion={reducedMotion}
          />
        </>
      )}
      {branches &&
        ["Board", "CPU feed", "GPU aux"].map((label, i) => (
          <g key={label}>
            <Unit
              x={690}
              y={83 + i * 139}
              color={["var(--board)", "var(--cpu)", "var(--gpu)"][i]}
              label={label}
            />
            {i !== 1 && (
              <Flow
                path={`M550 263V${124 + i * 139}H674`}
                color="var(--accent)"
                reducedMotion={reducedMotion}
              />
            )}
          </g>
        ))}
      {variant === "review" && (
        <Label x={728} y={524}>
          2 · Check cables
        </Label>
      )}
      {capacity && (
        <>
          <Label x={334} y={425}>
            {variant === "review"
              ? "1 · Check capacity"
              : "Demand within capacity"}
          </Label>
          <rect
            x="86"
            y="465"
            width="500"
            height="43"
            rx="5"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="3"
          />
          <rect x="94" y="473" width="292" height="27" fill="var(--accent)" />
        </>
      )}
    </>
  );
}

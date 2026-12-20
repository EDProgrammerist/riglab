import type { SceneProps } from "../types";
import { Supply, Slab } from "../primitives/Hardware";
import { Label, Unit } from "../primitives/Diagram";
import { Flow } from "../primitives/Annotations";
export default function PowerSupplyScene({
  variant,
  reducedMotion,
}: SceneProps) {
  const branches = ["power-paths", "capacity", "review"].includes(variant);
  const input = variant === "power-source";
  const capacity = variant === "capacity" || variant === "review";
  return (
    <>
      <g
        className="supply-view"
        transform={
          input
            ? "translate(74 -48) scale(1.32)"
            : branches
              ? undefined
              : "translate(62 -15) scale(1.16)"
        }
      >
        <g className="bench">
          <Slab x={58} y={176} w={134} h={173} d={14} fill="var(--steel)">
            <circle
              cx="67"
              cy="75"
              r="47"
              fill="var(--bay)"
              stroke="var(--outline)"
              strokeWidth="3"
            />
            <path
              d="M35 76q16-50 32 0t32 0"
              fill="none"
              stroke="var(--outline)"
              strokeWidth="5"
            />
            <circle cx="67" cy="14" r="4" />
            <circle cx="67" cy="158" r="4" />
          </Slab>
        </g>
        <Label x={125} y={145}>
          AC input
        </Label>
        <Flow
          path="M208 263H270"
          color="var(--accent)"
          reducedMotion={reducedMotion}
        />
        <g className="bench" transform="translate(284 218) scale(1.32)">
          <path
            d="M0 0l45-34h162v64l-45 34Z"
            fill="var(--steel)"
            stroke="var(--outline)"
            strokeWidth="2"
          />
          <path
            d="M162 0l45-34v64l-45 34Z"
            fill="var(--outline)"
            opacity=".32"
          />
          <g
            transform="matrix(1 0 -1.3 1 106 -17)"
            fill="none"
            stroke="var(--outline)"
            strokeWidth="2"
          >
            {[10, 18, 26, 34].map((r) => (
              <ellipse key={r} rx={r} ry={r * 0.4} />
            ))}
          </g>
          <Supply />
        </g>
        {!input && (
          <>
            <Label x={614} y={215}>
              DC
            </Label>
            <Flow
              key={variant}
              path="M565 263H674"
              color="var(--accent)"
              reducedMotion={reducedMotion}
            />
          </>
        )}
      </g>
      {branches &&
        ["Board", "CPU feed", "GPU aux"].map((label, i) => (
          <g
            key={label}
            className="leader"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <Unit
              x={690}
              y={83 + i * 139}
              color={["var(--board)", "var(--cpu)", "var(--gpu)"][i]}
              label={label}
            />
            {i !== 1 && (
              <Flow
                delayMs={220}
                path={`M583 263V${124 + i * 139}H674`}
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
          <rect
            x="94"
            y="473"
            className="capacity-fill"
            width="292"
            height="27"
            fill="var(--accent)"
          />
        </>
      )}
    </>
  );
}

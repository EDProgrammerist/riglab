import type { SceneProps } from "../types";
import { Flow, Focus } from "../primitives/Annotations";
import { Label, Unit, Place } from "../primitives/Diagram";
import { Chip, Slab } from "../primitives/Hardware";
export default function CpuBasicsScene({ variant, reducedMotion }: SceneProps) {
  const cores = variant === "cores-threads";
  const exec = variant === "execute";
  const cache = variant === "cache";
  const intro = variant === "cpu-package";
  const review = variant === "review";
  return (
    <>
      <Slab x={86} y={132} w={768} h={305} d={24} fill="var(--bay)">
        {Array.from({ length: 28 }, (_, i) => (
          <rect
            key={i}
            x={14 + 27 * i}
            y="295"
            width="10"
            height="22"
            fill="var(--cpu)"
            stroke="var(--outline)"
          />
        ))}
      </Slab>
      <Label x={475} y={88}>
        {intro
          ? "CPU package"
          : cores
            ? "Parallel work"
            : cache
              ? "Memory hierarchy"
              : "Instruction path"}
      </Label>
      {intro ? (
        <>
          <g transform="translate(140 187) scale(2.7)">
            <Chip />
          </g>
          <Unit x={536} y={174} label="Core A" color="var(--cpu)" />
          <Unit x={536} y={310} label="Core B" color="var(--cpu)" />
          <path
            d="M362 221L533 174M362 355L533 390"
            stroke="var(--ink)"
            strokeDasharray="5 5"
            strokeWidth="2"
          />
        </>
      ) : cores ? (
        <>
          {[184, 314].map((y, i) => (
            <g key={y}>
              <Unit
                x={140}
                y={y}
                label={"Thread " + (i + 1)}
                color="var(--ram)"
              />
              <Flow
                path={"M350 " + (y + 40) + "h236"}
                color="var(--ink)"
                reducedMotion={reducedMotion}
              />
              <Unit
                x={604}
                y={y}
                label={i ? "Core B" : "Core A"}
                color="var(--cpu)"
              />
            </g>
          ))}
        </>
      ) : (
        <>
          {(cache
            ? ["Core", "Cache", "RAM"]
            : exec
              ? ["3 + 2", "ALU", "Store 5"]
              : ["Fetch", "Decode", "Execute"]
          ).map((label, i) => (
            <Unit
              key={label}
              x={116 + 259 * i}
              y={242}
              label={label}
              color={["var(--cpu)", "var(--board)", "var(--ram)"][i]}
            />
          ))}
          <Flow
            path="M318 282H367"
            color="var(--ink)"
            reducedMotion={reducedMotion}
          />
          {variant !== "fetch-decode" && !cache && (
            <Flow
              path="M577 282H626"
              color="var(--ink)"
              reducedMotion={reducedMotion}
            />
          )}
          {cache && (
            <>
              <Flow
                path="M380 309H320"
                color="var(--ink)"
                reducedMotion={reducedMotion}
              />
              <path
                d="M577 282H626"
                stroke="var(--ink)"
                strokeWidth="2"
                strokeDasharray="4 6"
              />
            </>
          )}
          <Place key={variant} reducedMotion={reducedMotion}>
            <Focus
              x={105}
              y={218}
              w={cache || variant === "fetch-decode" ? 478 : 730}
              h={126}
            />
          </Place>
          <Label x={468} y={394}>
            {exec
              ? "Inputs → arithmetic unit → register"
              : cache
                ? "Cache hit · no RAM read"
                : review
                  ? "One instruction, three stages"
                  : "ADD · identify the operation"}
          </Label>
        </>
      )}
    </>
  );
}

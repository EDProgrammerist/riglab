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
      <Slab x={86} y={132} w={768} h={305} d={24} fill="var(--board)">
        <rect
          x="21"
          y="21"
          width="726"
          height="263"
          rx="13"
          fill="var(--surface-canvas)"
          stroke="var(--outline)"
          strokeWidth="3"
        />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d={`M${275 + 26 * i} 23v17l20 20h30l12 12v23`}
            fill="none"
            stroke="var(--outline)"
            strokeWidth="2"
            opacity=".2"
          />
        ))}
        {[12, 756].map((x) =>
          [15, 286].map((y) => (
            <circle
              key={x + y}
              cx={x}
              cy={y}
              r="5"
              fill="var(--cpu)"
              stroke="var(--outline)"
            />
          )),
        )}
        <path
          d="M30 10H740"
          stroke="var(--outline)"
          strokeDasharray="12 9"
          strokeWidth="8"
          opacity=".65"
        />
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
          <g transform="translate(152 192) scale(2.7)">
            <Chip />
          </g>
          <Place reducedMotion={reducedMotion}>
            <Unit x={536} y={174} label="Core A" color="var(--cpu)" />
            <Unit x={536} y={310} label="Core B" color="var(--cpu)" />
          </Place>
          {[174, 310].map((y) => (
            <g key={y} transform={`translate(746 ${y})`}>
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  y={22 * i}
                  width="56"
                  height="15"
                  rx="2"
                  fill="var(--ram)"
                  stroke="var(--outline)"
                  strokeWidth="2"
                />
              ))}
            </g>
          ))}
          <path
            d="M378 221L533 174M378 355L533 390"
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
                delayMs={240}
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
            <Place
              key={variant + label}
              delayMs={i * 120}
              from={{ x: -12, y: 0 }}
              reducedMotion={reducedMotion}
            >
              <Unit
                x={133 + 245 * i}
                y={242}
                label={label}
                color={["var(--cpu)", "var(--board)", "var(--ram)"][i]}
              />
            </Place>
          ))}
          <Flow
            key={variant}
            delayMs={180}
            path="M335 282H370"
            color="var(--ink)"
            reducedMotion={reducedMotion}
          />
          {variant !== "fetch-decode" && !cache && (
            <Flow
              delayMs={730}
              key={variant + "-output"}
              path="M580 282H615"
              color="var(--ink)"
              reducedMotion={reducedMotion}
            />
          )}
          {cache && (
            <>
              <Flow
                delayMs={730}
                path="M374 309H337"
                color="var(--ink)"
                reducedMotion={reducedMotion}
              />
              <path
                d="M580 282H615"
                stroke="var(--ink)"
                strokeWidth="2"
                strokeDasharray="4 6"
              />
            </>
          )}
          <Place key={variant} reducedMotion={reducedMotion}>
            <Focus
              x={122}
              y={218}
              w={cache || variant === "fetch-decode" ? 464 : 709}
              h={126}
            />
          </Place>
          <Label x={470} y={393}>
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

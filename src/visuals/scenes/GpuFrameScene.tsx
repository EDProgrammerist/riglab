import type { SceneProps } from "../types";
import { Flow, Focus } from "../primitives/Annotations";
import { Label, Unit, Place } from "../primitives/Diagram";
import { Slab, Chip, GraphicsCard } from "../primitives/Hardware";
function Sign({ pixels, wire }: { pixels: boolean; wire?: boolean }) {
  return (
    <g>
      {pixels ? (
        Array.from({ length: 8 }, (_, y) =>
          Array.from({ length: y + 1 }, (_, x) => (
            <rect
              key={y * 10 + x}
              x={-8 * y + x * 16 - 7}
              y={y * 15 - 60}
              width="14"
              height="13"
              fill={x === 0 || x === y || y === 7 ? "var(--gpu)" : "var(--cpu)"}
              className="sample"
              style={{ animationDelay: `${y * 42}ms` }}
            />
          )),
        )
      ) : (
        <path
          d="M0 -62L-66 60H66Z"
          fill={wire ? "none" : "var(--gpu)"}
          stroke="var(--outline)"
          strokeWidth="5"
        />
      )}
    </g>
  );
}
function Monitor() {
  return (
    <>
      <path
        d="M662 341v34l-47 12v9h154v-9l-47-12v-34Z"
        fill="var(--steel)"
        stroke="var(--outline)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M620 387h144" stroke="var(--outline)" strokeWidth="2" />
      <Slab x={550} y={146} w={284} h={208} d={14} fill="var(--steel)" />
      <rect
        x="561"
        y="157"
        width="262"
        height="175"
        rx="5"
        fill="var(--outline)"
      />
      <circle
        cx="693"
        cy="343"
        r="4"
        fill="var(--board)"
        stroke="var(--outline)"
      />
      <path d="M570 166H709L570 284Z" fill="#fff" opacity=".08" />
    </>
  );
}
export default function GpuFrameScene({ variant, reducedMotion }: SceneProps) {
  const index = [
    "game-state",
    "cpu-work",
    "gpu-work",
    "frame-buffer",
    "display",
    "review",
  ].indexOf(variant);
  return (
    <>
      {["Scene", "CPU", "GPU", "Buffer", "Screen"].map((name, i) => (
        <g key={name}>
          <Label x={131 + 173 * i} y={532}>
            {name}
          </Label>
          <rect
            x={75 + i * 173}
            y="432"
            width="112"
            height="46"
            rx="5"
            fill={
              index === i || index === 5
                ? "var(--accent-soft)"
                : "var(--surface-subtle)"
            }
            stroke="var(--ink)"
            strokeWidth="2"
          />
          <g
            transform={`translate(${131 + 173 * i} 455)`}
            stroke="var(--ink)"
            strokeWidth="2"
            fill="none"
            strokeLinejoin="round"
          >
            <path
              d={
                [
                  "M0 -15L-16 13H16Z",
                  "M-13 -13H13V13H-13ZM-7 -7H7V7H-7ZM-6 -13v-5m12 5v-5m-12 31v5m12-5v5",
                  "M-24 -12H24V12H-24ZM-6 0a6 6 0 1 1-12 0a6 6 0 1 1 12 0M17 0a6 6 0 1 1-12 0a6 6 0 1 1 12 0",
                  "M-16 -12H16V12H-16ZM-5 -12v24M5 -12v24M-16 0h32",
                  "M-20 -13H20V9H-20ZM0 9v6m-10 0h20",
                ][i]
              }
            />
          </g>
          {i < 4 && (
            <path
              d={`M${190 + i * 173} 454h50`}
              stroke="var(--ink)"
              strokeWidth="2"
            />
          )}
          {index === i && <Focus x={66 + i * 173} y={423} w={130} h={64} />}
        </g>
      ))}
      <Label x={480} y={82}>
        {
          [
            "Rotate the sign",
            "Submit a draw",
            "Rasterize and shade",
            "Back buffer · previous display",
            "Present the new frame",
            "From state to screen",
          ][index]
        }
      </Label>
      {index === 1 ? (
        <>
          <g transform="translate(170 174) scale(2.1)">
            <Chip />
          </g>
          <g transform="translate(566 208)">
            <GraphicsCard />
          </g>
          <g transform="translate(385 159) scale(.76)">
            <Place
              reducedMotion={reducedMotion}
              from={{ x: -100, y: 0 }}
              delayMs={170}
            >
              <Unit x={0} y={0} label="Draw" color="var(--gpu)" />
            </Place>
          </g>
        </>
      ) : (
        <>
          <Slab x={142} y={146} w={244} h={208} d={18} fill="var(--steel)">
            <rect
              x="10"
              y="10"
              width="224"
              height="188"
              fill={index >= 3 ? "var(--outline)" : "var(--steel)"}
              stroke="var(--outline)"
              strokeWidth="2"
              rx="5"
            />
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={`M${26 + i * 24} 11v186M10 ${24 + i * 20}h224`}
                stroke={index >= 3 ? "var(--steel)" : "var(--outline)"}
                opacity=".22"
              />
            ))}
          </Slab>
          <Monitor />
          <g transform={`translate(264 248) rotate(${index === 0 ? 0 : 18})`}>
            <Sign pixels={index >= 3} wire={index === 2} />
          </g>
          <g transform="translate(692 248)">
            <Place
              key={variant}
              reducedMotion={reducedMotion}
              delayMs={index === 4 ? 290 : 0}
              from={index === 4 ? { x: -428, y: 0 } : undefined}
            >
              <g transform={index === 3 ? undefined : "rotate(18)"}>
                <g className={index === 0 ? "tilt-sign" : undefined}>
                  <Sign pixels={index >= 2} />
                </g>
              </g>
            </Place>
          </g>
        </>
      )}
      {index !== 3 && (
        <Flow
          key={variant}
          delayMs={index === 1 ? 300 : 120}
          path={index === 1 ? "M365 264H545" : "M424 248H532"}
          reducedMotion={reducedMotion}
          color="var(--ink)"
        />
      )}
    </>
  );
}

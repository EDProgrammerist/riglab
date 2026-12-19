import type { SceneProps } from "../types";
import { Flow, Focus } from "../primitives/Annotations";
import { Label, Unit, Place } from "../primitives/Diagram";
import { Slab } from "../primitives/Hardware";
function Sign({ pixels }: { pixels: boolean }) {
  return (
    <g>
      {pixels ? (
        Array.from({ length: 8 }, (_, y) =>
          Array.from({ length: y + 1 }, (_, x) => (
            <rect
              key={x}
              x={-8 * y + x * 16 - 7}
              y={y * 15 - 60}
              width="14"
              height="13"
              fill="var(--gpu)"
            />
          )),
        )
      ) : (
        <path
          d="M0 -62L-66 60H66Z"
          fill="var(--gpu)"
          stroke="var(--outline)"
          strokeWidth="3"
        />
      )}
    </g>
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
                ? "var(--accent)"
                : "var(--surface-subtle)"
            }
            stroke="var(--ink)"
            strokeWidth="2"
          />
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
      <Slab x={142} y={146} w={244} h={208} d={18} fill="var(--bay)" />
      <Slab x={570} y={146} w={244} h={208} d={18} fill="var(--steel)" />
      <rect
        x="582"
        y="158"
        width="220"
        height="180"
        rx="4"
        fill="var(--outline)"
      />
      <g transform={`translate(264 248) rotate(${index === 0 ? 0 : 18})`}>
        <Sign pixels={index >= 3} />
      </g>
      {index === 1 ? (
        <Unit x={597} y={214} label="Draw" color="var(--gpu)" />
      ) : (
        <g transform={`translate(692 248) rotate(${index === 3 ? 0 : 18})`}>
          <Place key={variant} reducedMotion={reducedMotion}>
            <Sign pixels={index >= 2} />
          </Place>
        </g>
      )}
      {index !== 3 && (
        <Flow
          key={variant}
          path="M424 248H542"
          reducedMotion={reducedMotion}
          color="var(--ink)"
        />
      )}
    </>
  );
}

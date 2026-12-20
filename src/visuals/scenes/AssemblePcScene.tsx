import { BoardComparison } from "./BoardComparison";
import type { SceneProps } from "../types";
import { Case } from "../primitives/Case";
import { Mainboard, BoardParts } from "../primitives/Mainboard";
import { Supply, Fan } from "../primitives/Hardware";
import { Label, Place } from "../primitives/Diagram";
import { Flow, Focus } from "../primitives/Annotations";
export default function AssemblePcScene({
  variant,
  seated,
  reducedMotion,
}: SceneProps) {
  if (variant === "board-parts")
    return (
      <BoardComparison seated={seated === true} reducedMotion={reducedMotion} />
    );
  const loose = variant === "prepare";
  const card = !loose && variant !== "case-mount";
  const power = card && variant !== "gpu-storage";
  const check = variant === "preflight";
  return (
    <>
      <g transform="matrix(.85 .15 0 .9 480 101)">
        <Case />
        {power && (
          <g transform="translate(34 301)">
            <Supply />
          </g>
        )}
      </g>
      <g
        transform={
          loose
            ? "matrix(.83 .15 0 .85 60 122)"
            : "matrix(.65 .115 0 .68 523 144)"
        }
      >
        <Place key={loose ? "bench" : "mounted"} reducedMotion={reducedMotion}>
          <Mainboard />
          {variant !== "prepare" && (
            <BoardParts
              parts={[
                "cpu-socket",
                "memory-slots",
                "storage",
                ...(card ? ["expansion"] : []),
              ]}
              reducedMotion={reducedMotion}
            />
          )}
          {card && <Fan x={164} y={86} r={54} />}
        </Place>
        {variant === "case-mount" &&
          [12, 408].map((x) =>
            [12, 338].map((y) => (
              <circle
                key={x + y * 500}
                cx={x}
                cy={y}
                r="17"
                stroke="var(--ink)"
                fill="none"
                strokeWidth="5"
              />
            )),
          )}
      </g>
      {loose ? (
        <Label x={240} y={536}>
          {"□ Manuals  □ Fit"}
        </Label>
      ) : (
        <>
          <Label x={240} y={146}>
            {check
              ? "Review before startup"
              : power
                ? "Connection groups"
                : card
                  ? "Card clearance"
                  : "Mounting points"}
          </Label>
          {(power
            ? check
              ? ["Mounting", "Connections", "Fan clearance"]
              : ["Board power", "Graphics power", "Cooler fan"]
            : card
              ? ["GPU length", "Drive access"]
              : ["Board holes", "Case supports"]
          ).map((label, i) => (
            <Label key={label} x={240} y={224 + i * 65}>
              {check ? "□ " : ""}
              {label}
            </Label>
          ))}
          {variant === "connections" &&
            [
              "M577 401H501V280H548",
              "M616 416H701V362",
              "M623 211H571V178",
            ].map((path) => (
              <Flow
                key={path}
                path={path}
                color="var(--ink)"
                reducedMotion={reducedMotion}
              />
            ))}
          {variant === "gpu-storage" && (
            <Focus x={538} y={303} w={218} h={94} />
          )}
          {check && <Focus x={503} y={123} w={348} h={355} />}
        </>
      )}
    </>
  );
}

import { motion } from "motion/react";
import type { SceneProps } from "../types";
import { Callout, Flow, Focus } from "../primitives/Annotations";
import { Case, caseView } from "../primitives/Case";
import {
  Chip,
  Drive,
  Fan,
  GraphicsCard,
  MemoryStick,
  Slab,
  Supply,
} from "../primitives/Hardware";

const parts = [
  {
    label: "Board",
    x: 337,
    y: 223,
    level: 184,
    right: false,
    step: "find-board",
  },
  { label: "CPU", x: 417, y: 176, level: 65, right: false, step: "compute" },
  { label: "GPU", x: 335, y: 339, level: 324, right: false, step: "compute" },
  {
    label: "PSU",
    x: 319,
    y: 417,
    level: 460,
    right: false,
    step: "supply-cool",
  },
  {
    label: "RAM",
    x: 525,
    y: 206,
    level: 141,
    right: true,
    step: "keep-data-close",
  },
  {
    label: "SSD",
    x: 450,
    y: 298,
    level: 289,
    right: true,
    step: "keep-data-close",
  },
  {
    label: "Fans",
    x: 671,
    y: 344,
    level: 398,
    right: true,
    step: "supply-cool",
  },
];
function Board() {
  return (
    <Slab x={32} y={32} w={308} h={242} d={8} fill="var(--board)">
      {[0, 6, 12, 18, 24].map((d) => (
        <path
          key={d}
          d={`M30 ${110 + d}h40l30 -30h100l20 -20v-32`}
          fill="none"
          stroke="var(--outline)"
          opacity=".48"
        />
      ))}
      {[8, 30, 52, 74, 96].map((x) => (
        <rect key={x} x={x} y="8" width="16" height="15" rx="2" />
      ))}
      <rect x="10" y="30" width="60" height="64" rx="3" fill="var(--steel)" />
      {[42, 55, 68, 81].map((y) => (
        <rect key={y} x="18" y={y} width="42" height="5" />
      ))}
      <rect x="91" y="30" width="98" height="92" rx="4" />
      <rect x="30" y="173" width="230" height="14" />
    </Slab>
  );
}
export default function PcAnatomyScene({ variant, reducedMotion }: SceneProps) {
  const intro = variant === "meet-system";
  const review = variant === "review";
  const compute = variant === "compute";
  const data = variant === "keep-data-close";
  const power = variant === "supply-cool";
  const board = variant === "find-board";
  return (
    <>
      <g className="tower" transform="translate(66 28) scale(.86)">
        <path
          d="M194 425L355 351 778 454 606 555Z"
          fill="var(--accent-soft)"
          stroke="var(--board)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M226 414L364 354 748 450 616 531Z"
          fill="var(--surface-panel)"
          stroke="var(--outline)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <g transform={caseView}>
          <g className={power ? "ventilating" : undefined}>
            <Case />
          </g>
          <Board />
          <path
            d="M353 43v245q0 21-23 21h-83q-15 0-15 15v15h-31M346 43v237q0 21-23 21h-84q-15 0-15 15v15h-23"
            fill="none"
            stroke="var(--outline)"
            strokeWidth="4"
          />
          {board && <Focus x={25} y={19} w={330} h={263} />}
          <g className="installed-parts" opacity={board ? 0.4 : 1}>
            <g transform="translate(132 72)">
              <Chip />
            </g>
            {[243, 272].map((x) => (
              <g key={x} transform={`translate(${x} 44)`}>
                <MemoryStick />
              </g>
            ))}
            <g transform="translate(126 163)">
              <Drive />
            </g>
            <g transform="translate(45 211)">
              <GraphicsCard />
            </g>
            <g transform="translate(28 304)">
              <Supply />
            </g>
            <Fan x={73} y={86} r={40} />
          </g>
          {compute && (
            <>
              <Focus x={124} y={61} w={98} h={90} />
              <Focus x={36} y={194} w={308} h={102} />
            </>
          )}
          {data && (
            <>
              <Focus x={234} y={34} w={73} h={144} />
              <Flow
                path="M186 175 H114 V50 H250"
                color="var(--ink)"
                reducedMotion={reducedMotion}
              />
            </>
          )}
          {power && (
            <>
              <Focus x={20} y={293} w={188} h={82} />
              <Focus x={25} y={40} w={96} h={94} />
              <Flow
                path="M118 332 H18 V172 H54"
                color="var(--ink)"
                reducedMotion={reducedMotion}
              />
            </>
          )}
          {intro && (
            <motion.rect
              width="390"
              height="390"
              fill="var(--steel)"
              initial={{ opacity: reducedMotion ? 0 : 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          )}
        </g>
      </g>
      {parts
        .filter(
          (p) =>
            review ||
            p.step === variant ||
            (intro && ["GPU", "Board"].includes(p.label)),
        )
        .map((p) => (
          <Callout
            key={variant + p.label}
            {...p}
            x={66 + p.x * 0.86}
            y={28 + p.y * 0.86}
          />
        ))}
    </>
  );
}

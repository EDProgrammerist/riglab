import type { ReactNode } from "react";
import { Slab } from "./Hardware";
export function Label({
  x,
  y,
  children,
}: {
  x: number;
  y: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      className="diagram-label"
      fontSize="24"
      fontWeight="600"
      textAnchor="middle"
      fill="var(--ink)"
    >
      {children}
    </text>
  );
}
export function Unit({
  x,
  y,
  label,
  color,
}: {
  x: number;
  y: number;
  label: string;
  color: string;
}) {
  return (
    <Slab x={x} y={y} w={184} h={82} d={14} fill={color}>
      <path
        d="M12 14h30m7 0h10m66 54h46"
        stroke="var(--outline)"
        strokeWidth="3"
        opacity=".5"
      />
      <path
        d="M6 6H178V76H6Z"
        fill="none"
        stroke="var(--outline)"
        opacity=".35"
        strokeWidth="1.5"
      />
      <text
        className="unit-label"
        x="92"
        y="49"
        fontSize="23"
        fontWeight="700"
        textAnchor="middle"
      >
        {label}
      </text>
    </Slab>
  );
}
export function Place({
  children,
  reducedMotion,
  delayMs,
  from,
}: {
  children: ReactNode;
  reducedMotion: boolean;
  delayMs?: number;
  from?: { x: number; y: number };
}) {
  return (
    <g
      className={reducedMotion ? undefined : "place-part"}
      style={
        reducedMotion
          ? undefined
          : {
              translate: `${from?.x ?? 0}px ${from?.y ?? -30}px`,
              animationDelay: `${delayMs ?? 0}ms`,
            }
      }
    >
      {children}
    </g>
  );
}

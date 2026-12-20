import type { ReactNode } from "react";
import { motion } from "motion/react";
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
    <motion.g
      initial={
        reducedMotion
          ? false
          : { x: from?.x ?? 0, y: from?.y ?? -30, opacity: 0 }
      }
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{
        duration: reducedMotion ? 0 : 0.5,
        delay: reducedMotion ? 0 : (delayMs ?? 0) / 1000,
        ease: [0.22, 0.72, 0.24, 1],
      }}
    >
      {children}
    </motion.g>
  );
}

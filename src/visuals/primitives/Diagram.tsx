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
    <text x={x} y={y} fontSize="23" textAnchor="middle" fill="var(--ink)">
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
      <text x="92" y="49" fontSize="22" textAnchor="middle">
        {label}
      </text>
    </Slab>
  );
}
export function Place({
  children,
  reducedMotion,
}: {
  children: ReactNode;
  reducedMotion: boolean;
}) {
  return (
    <motion.g
      initial={reducedMotion ? false : { y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.46 }}
    >
      {children}
    </motion.g>
  );
}

import { motion } from "motion/react";
import { useId } from "react";
export function Callout({
  x,
  y,
  label,
  right,
  level,
}: {
  x: number;
  y: number;
  label: string;
  right: boolean;
  level: number;
}) {
  const edge = right ? 750 : 212;
  return (
    <g className="leader callout" stroke="var(--ink)" strokeWidth="2">
      <path
        fill="none"
        d={`M${x} ${y} L${edge} ${level}h${right ? 18 : -18}`}
      />
      <circle cx={x} cy={y} r="5" fill="var(--surface-panel)" />
      <rect
        x={right ? 767 : 62}
        y={level - 24}
        width="132"
        height="48"
        rx="24"
        strokeWidth="3"
        fill="var(--surface-panel)"
        className="pin"
      />
      <text
        x={right ? 833 : 128}
        y={level + 7}
        textAnchor="middle"
        fill="var(--ink)"
        stroke="none"
        fontSize="24"
        fontWeight="700"
      >
        {label}
      </text>
    </g>
  );
}
export function Flow({
  path,
  delayMs,
  color,
  reducedMotion,
}: {
  path: string;
  delayMs?: number;
  color: string;
  reducedMotion: boolean;
}) {
  const id = useId();
  return (
    <g>
      <defs>
        <marker
          id={id}
          viewBox="0 0 12 12"
          refX="10"
          refY="6"
          markerWidth="4"
          markerHeight="4"
          orient="auto"
        >
          <path d="M0 0L12 6 0 12Z" fill={color} />
        </marker>
      </defs>
      <motion.path
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeDasharray="10 8"
        strokeLinecap="round"
        d={path}
        markerEnd={`url(#${id})`}
        initial={
          reducedMotion ? false : { strokeDashoffset: 36, opacity: 0.35 }
        }
        animate={{ strokeDashoffset: 0, opacity: 1 }}
        transition={{
          duration: 0.65,
          delay: reducedMotion ? 0 : (delayMs ?? 0) / 1000,
        }}
      />
      {!reducedMotion && (
        <circle
          key={path}
          r="7"
          stroke="var(--surface-panel)"
          strokeWidth="3"
          fill={color}
          className="flow-packet"
          style={{
            animationDelay: delayMs === undefined ? undefined : `${delayMs}ms`,
            offsetPath: `path('${path}')`,
          }}
        />
      )}
    </g>
  );
}
export function Focus({
  x,
  y,
  w,
  h,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="8"
      fill="none"
      stroke="var(--ink)"
      className="focus-ring"
      strokeDasharray="7 4"
      strokeWidth="3"
    />
  );
}

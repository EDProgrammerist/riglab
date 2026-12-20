import type { ReactNode } from "react";
export function Slab({
  x,
  y,
  w,
  h,
  d,
  fill,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  d: number;
  fill: string;
  children?: ReactNode;
}) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      fill={fill}
      stroke="var(--outline)"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d={`M0 0l${d} ${-d / 2}h${w}v${h}l${-d} ${d / 2}Z`} />
      <path
        fill="#392e2b"
        opacity=".18"
        d={`M${w} 0l${d} ${-d / 2}v${h}l${-d} ${d / 2}Z`}
      />
      <path
        d={`M0 0l${d} ${-d / 2}h${w}l${-d} ${d / 2}Z`}
        fill="#fff"
        fillOpacity=".35"
      />
      <rect width={w} height={h} rx="4" />
      <path
        d={`M3 ${h - 3}V3H${w - 3}`}
        stroke="#fff"
        strokeOpacity=".48"
        fill="none"
      />
      <g fill="var(--outline)" stroke="none">
        {children}
      </g>
    </g>
  );
}
export function Fan({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${r / 40})`}
      stroke="var(--outline)"
      strokeWidth="2"
    >
      <circle r="40" fill="var(--steel)" />
      <circle r="35" fill="var(--outline)" />
      <g className="fan-rotor">
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 40})`}
            fill="var(--cool)"
            d="M-6 0Q-22-18 -10-30 Q-5-34 8-31 Q-2-19 6 0Z"
          />
        ))}
      </g>
      <circle r="37" fill="none" stroke="#fff" opacity=".55" />
      <circle r="10" fill="var(--steel)" />
      <circle r="4" fill="var(--outline)" />
    </g>
  );
}
export function Chip() {
  return (
    <Slab x={0} y={0} w={76} h={70} d={7} fill="var(--cpu)">
      <rect
        x="8"
        y="8"
        width="60"
        height="54"
        rx="6"
        fill="#fff"
        opacity=".45"
      />
      <path d="M12 12h9l-9 9Z" />
      <path
        d="M13 24V12H60M16 57H59"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
      />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path
          key={i}
          d={`M${13 + 7 * i} 2v4m0 58v4`}
          stroke="var(--outline)"
          strokeWidth="3"
        />
      ))}
      <text x="38" y="42" textAnchor="middle" fontSize="18">
        CPU
      </text>
    </Slab>
  );
}
export function MemoryStick() {
  return (
    <Slab x={0} y={0} w={18} h={126} d={8} fill="var(--ram)">
      <path
        d="M1 5V53M1 62V120"
        stroke="var(--cpu)"
        strokeWidth="3"
        strokeDasharray="3 1"
      />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x="4" y={7 + i * 19} width="10" height="15" rx="1" />
      ))}
    </Slab>
  );
}
export function Drive() {
  return (
    <Slab x={0} y={0} w={108} h={28} d={4} fill="var(--drive)">
      {[6, 32, 58].map((x) => (
        <rect key={x} x={x} y="4" width="21" height="20" rx="2" />
      ))}
      <path
        d="M1 2V26"
        stroke="var(--cpu)"
        strokeWidth="5"
        strokeDasharray="3 1"
      />
      <circle
        cx="98"
        cy="14"
        r="6"
        fill="var(--steel)"
        stroke="var(--outline)"
        strokeWidth="2"
      />
      <path d="M95 14h6" stroke="var(--outline)" strokeWidth="2" />
    </Slab>
  );
}
export function GraphicsCard() {
  return (
    <Slab x={0} y={0} w={270} h={78} d={22} fill="var(--gpu)">
      <path
        d="M4 4h148l20 20v31l-19 19H4Z"
        fill="var(--outline)"
        opacity=".22"
      />
      <path
        d="M12 78h50m6 0h73"
        stroke="var(--cpu)"
        strokeWidth="6"
        strokeDasharray="4 1"
      />
      <path
        d="M-6 -3v84m0 -84h-9"
        fill="none"
        stroke="var(--outline)"
        strokeWidth="5"
      />
      <Fan x={51} y={39} r={33} />
      <Fan x={135} y={39} r={33} />
      <path d="M180 10h80v6h-80Zm0 52h80v6h-80Z" />
      <text x="220" y="46" fontSize="20" textAnchor="middle">
        GPU
      </text>
    </Slab>
  );
}
export function Supply() {
  return (
    <Slab x={0} y={0} w={162} h={64} d={16} fill="var(--steel)">
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={10 + 7 * i} y="10" width="4" height="44" rx="2" />
      ))}
      <rect
        x="86"
        y="13"
        width="61"
        height="38"
        rx="4"
        fill="var(--bay)"
        stroke="var(--outline)"
        strokeWidth="2"
      />
      <path d="M12 32h63" stroke="var(--steel)" strokeWidth="3" />
      <text x="116" y="40" fontSize="22" textAnchor="middle">
        PSU
      </text>
    </Slab>
  );
}

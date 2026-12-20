import { Fan, Slab } from "./Hardware";
export function Case() {
  return (
    <>
      <Slab x={0} y={0} w={390} h={390} d={80} fill="var(--steel)">
        <rect
          x="12"
          y="12"
          width="366"
          height="366"
          rx="6"
          fill="var(--bay)"
          stroke="var(--outline)"
          strokeWidth="2"
        />
        {[6, 384].map((x) =>
          [7, 383].map((y) => <circle key={x + y * 400} cx={x} cy={y} r="3" />),
        )}
        {[296, 313, 330, 347].map((y) => (
          <rect
            key={y}
            x="204"
            y={y}
            width="138"
            height="8"
            rx="4"
            opacity=".4"
          />
        ))}
      </Slab>
      <path d="M18 390v11h48v-11m258 0v11h48v-11" fill="var(--outline)" />
      <path d="M395 5l70-35v368l-70 35Z" fill="var(--outline)" opacity=".15" />
      <path
        d="M400 20l60-30M400 364l60-30"
        stroke="var(--outline)"
        strokeWidth="2"
      />
      <g transform="matrix(.68 -.34 0 1 430 46)">
        <circle
          cy="-39"
          r="9"
          fill="var(--cool)"
          stroke="var(--outline)"
          strokeWidth="3"
        />
        {[38, 148, 258].map((y) => (
          <Fan key={y} x={0} y={y} r={49} />
        ))}
      </g>
      <g
        transform="matrix(1 0 -2 1 110 -33)"
        fill="var(--outline)"
        opacity=".62"
      >
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={i * 16} width="8" height="24" rx="3" />
        ))}
      </g>
    </>
  );
}
export const caseView = "matrix(1 .21 0 .97 242 78)";

import { Chip, Drive, GraphicsCard, MemoryStick, Slab } from "./Hardware";
import { Focus } from "./Annotations";
import { Place } from "./Diagram";
export function Mainboard() {
  return (
    <Slab x={0} y={0} w={420} h={350} d={14} fill="var(--board)">
      {[12, 408].map((x) =>
        [12, 338].map((y) => (
          <circle
            key={x + y * 100}
            cx={x}
            cy={y}
            r="6"
            fill="var(--bay)"
            stroke="var(--outline)"
          />
        )),
      )}
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M47 ${50 + i * 7}h190l30 -30h42M160 ${112 + i * 7}l50 50H385`}
          stroke="var(--outline)"
          fill="none"
          opacity=".55"
        />
      ))}
      {[34, 70, 106, 142].map((y) => (
        <rect
          key={y}
          x="7"
          y={y}
          width="56"
          height="29"
          fill="var(--steel)"
          stroke="var(--outline)"
        />
      ))}
      <path
        d="M60 215H290l32 32h67m-329-26h226l32 32h71M23 314h72l16 16h160"
        fill="none"
        stroke="var(--outline)"
        opacity=".6"
        strokeWidth="2"
      />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} transform={`translate(${87 + i * 23} 9)`}>
          <rect width="14" height="12" rx="2" />
          <path d="M3 3h8" stroke="var(--steel)" strokeWidth="2" />
        </g>
      ))}
      <rect x="330" y="276" width="66" height="55" rx="4" />
      <path
        d="M337 283h52m-52 8h52m-52 8h52m-52 8h52m-52 8h52m-52 8h52"
        stroke="var(--steel)"
        strokeWidth="3"
      />
      <rect x="103" y="27" width="122" height="118" rx="6" />
      <rect x="112" y="35" width="104" height="102" fill="var(--steel)" />
      <path
        d="M120 44H208V128H120Z"
        fill="none"
        stroke="var(--outline)"
        strokeWidth="5"
        strokeDasharray="3 4"
      />
      <path
        d="M225 34h9v115l-11 10h-15"
        fill="none"
        stroke="var(--outline)"
        strokeWidth="4"
      />
      {[277, 307, 337, 367].map((x) => (
        <rect key={x} x={x} y="32" width="15" height="146" rx="3" />
      ))}
      {[277, 307, 337, 367].map((x) => (
        <path
          key={x}
          d={`M${x + 7} 32v11m0 8v112m0 4v11`}
          stroke="var(--ram)"
          strokeWidth="4"
        />
      ))}
      <rect x="82" y="176" width="16" height="34" />
      <circle cx="191" cy="193" r="6" />
      {[235, 292].map((y) => (
        <rect key={y} x="47" y={y} width="276" height="17" rx="3" />
      ))}
      {[243, 300].map((y) => (
        <path
          key={y}
          d={`M55 ${y}h45m10 0h202`}
          stroke="var(--gpu)"
          strokeWidth="4"
        />
      ))}
    </Slab>
  );
}
export function BoardParts({
  parts,
  reducedMotion,
}: {
  parts: string[];
  reducedMotion: boolean;
}) {
  return (
    <>
      {parts.includes("cpu-socket") && (
        <Place
          delayMs={140}
          from={{ x: 0, y: -52 }}
          reducedMotion={reducedMotion}
        >
          <g transform="translate(123 52)">
            <Chip />
          </g>
          <Focus x={98} y={21} w={132} h={130} />
        </Place>
      )}
      {parts.includes("memory-slots") &&
        [304, 364].map((x, i) => (
          <Place
            key={x}
            delayMs={180 + i * 110}
            from={{ x: 28, y: -45 }}
            reducedMotion={reducedMotion}
          >
            <g transform={`translate(${x} 44)`}>
              <MemoryStick />
            </g>
          </Place>
        ))}
      {parts.includes("storage") && (
        <Place
          delayMs={240}
          from={{ x: 55, y: -12 }}
          reducedMotion={reducedMotion}
        >
          <g transform="translate(88 180)">
            <Drive />
          </g>
        </Place>
      )}
      {parts.includes("expansion") && (
        <Place
          delayMs={310}
          from={{ x: -35, y: -54 }}
          reducedMotion={reducedMotion}
        >
          <g transform="translate(43 246)">
            <GraphicsCard />
          </g>
        </Place>
      )}
    </>
  );
}

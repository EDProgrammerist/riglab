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
      <rect x="103" y="27" width="122" height="118" rx="6" />
      <rect x="112" y="35" width="104" height="102" fill="var(--steel)" />
      {[277, 307, 337, 367].map((x) => (
        <rect key={x} x={x} y="32" width="15" height="146" rx="3" />
      ))}
      <rect x="82" y="176" width="16" height="34" />
      <circle cx="191" cy="193" r="6" />
      {[235, 292].map((y) => (
        <rect key={y} x="47" y={y} width="276" height="17" rx="3" />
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
        <Place reducedMotion={reducedMotion}>
          <g transform="translate(123 52)">
            <Chip />
          </g>
          <Focus x={98} y={21} w={132} h={130} />
        </Place>
      )}
      {parts.includes("memory-slots") && (
        <Place reducedMotion={reducedMotion}>
          {[304, 364].map((x) => (
            <g key={x} transform={`translate(${x} 44)`}>
              <MemoryStick />
            </g>
          ))}
        </Place>
      )}
      {parts.includes("storage") && (
        <Place reducedMotion={reducedMotion}>
          <g transform="translate(88 180)">
            <Drive />
          </g>
        </Place>
      )}
      {parts.includes("expansion") && (
        <Place reducedMotion={reducedMotion}>
          <g transform="translate(43 246)">
            <GraphicsCard />
          </g>
        </Place>
      )}
    </>
  );
}

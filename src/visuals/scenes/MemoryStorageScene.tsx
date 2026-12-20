import type { SceneProps } from "../types";
import { Chip, Drive, MemoryStick, Slab } from "../primitives/Hardware";
import { Label, Unit, Place } from "../primitives/Diagram";
import { Flow } from "../primitives/Annotations";
export default function MemoryStorageScene({
  variant,
  reducedMotion,
}: SceneProps) {
  const changed = ["access", "save", "review"].includes(variant);
  const saved = variant === "save" || variant === "review";
  return (
    <>
      <g className="bench">
        <Slab x={76} y={213} w={192} h={168} d={16} fill="var(--board)">
          <path
            d="M15 10h157v148H15Z"
            stroke="var(--outline)"
            strokeWidth="3"
            strokeDasharray="6 5"
            fill="none"
          />
          <rect x="23" y="20" width="144" height="128" rx="6" />
        </Slab>
        {[107, 407].map((y, i) => (
          <g key={y}>
            <Slab x={349} y={y} w={295} h={97} d={13} fill="var(--bay)">
              <path
                d="M12 10h268M12 87h268"
                stroke="var(--outline)"
                opacity=".3"
              />
            </Slab>
            <path d={`M663 ${y + 44}h16`} stroke="var(--ink)" strokeWidth="2" />
            {i === 0 && (variant === "storage" || variant === "review") && (
              <rect
                x="681"
                y={y}
                width="184"
                height="82"
                rx="5"
                fill="var(--surface-panel)"
                stroke="var(--ink-muted)"
                strokeDasharray="7 5"
                strokeWidth="2"
              />
            )}
          </g>
        ))}
      </g>
      <g transform="translate(110 240) scale(1.6)">
        <Chip />
      </g>
      <g transform="translate(371 174) rotate(-90) scale(2)">
        <MemoryStick />
      </g>
      <g transform="translate(375 425) scale(2.2)">
        <Drive />
      </g>
      <Label x={490} y={76}>
        RAM · working copy
      </Label>
      <Label x={490} y={546}>
        SSD · saved file
      </Label>
      {variant !== "storage" && variant !== "review" ? (
        <Place
          key={changed ? "updated" : "loaded"}
          delayMs={changed ? 440 : 210}
          reducedMotion={reducedMotion}
          from={changed ? { x: -43, y: 0 } : { x: 0, y: 300 }}
        >
          <Unit
            x={681}
            y={107}
            label={changed ? "Pos. 5" : "Pos. 3"}
            color="var(--ram)"
          />
        </Place>
      ) : (
        <Label x={764} y={154}>
          Empty
        </Label>
      )}
      <Place
        key={saved ? "saved" : "original"}
        delayMs={saved ? 210 : 0}
        from={saved ? { x: 0, y: -300 } : { x: -43, y: 0 }}
        reducedMotion={reducedMotion}
      >
        <Unit
          x={681}
          y={407}
          label={saved ? "Pos. 5" : "Pos. 3"}
          color="var(--drive)"
        />
      </Place>
      {variant === "access" && (
        <Flow
          path="M186 203V152H334"
          color="var(--accent)"
          reducedMotion={reducedMotion}
        />
      )}
      {(variant === "save" || variant === "load-to-ram") && (
        <Flow
          path={saved ? "M494 217V386" : "M494 386V217"}
          color="var(--accent)"
          reducedMotion={reducedMotion}
        />
      )}
      <Label x={607} y={307}>
        {
          {
            "load-to-ram": "Read",
            access: "Update",
            save: "Write",
            review: "Power off",
            storage: "Before load",
          }[variant]
        }
      </Label>
    </>
  );
}

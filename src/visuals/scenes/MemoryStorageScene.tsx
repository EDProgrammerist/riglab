import type { SceneProps } from "../types";
import { Chip, Drive, MemoryStick } from "../primitives/Hardware";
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
      <g transform="translate(120 246) scale(1.6)">
        <Chip />
      </g>
      <g transform="translate(381 160) rotate(-90) scale(2)">
        <MemoryStick />
      </g>
      <g transform="translate(381 414) scale(2.2)">
        <Drive />
      </g>
      <Label x={490} y={90}>
        RAM · working copy
      </Label>
      <Label x={490} y={532}>
        SSD · saved file
      </Label>
      {variant !== "storage" && variant !== "review" ? (
        <Place key={variant} reducedMotion={reducedMotion}>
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
      <Unit
        x={681}
        y={407}
        label={saved ? "Pos. 5" : "Pos. 3"}
        color="var(--drive)"
      />
      {variant === "access" && (
        <Flow
          path="M199 232V142H360"
          color="var(--accent)"
          reducedMotion={reducedMotion}
        />
      )}
      {(variant === "save" || variant === "load-to-ram") && (
        <Flow
          path={saved ? "M494 187V390" : "M494 390V187"}
          color="var(--accent)"
          reducedMotion={reducedMotion}
        />
      )}
      <Label x={660} y={300}>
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

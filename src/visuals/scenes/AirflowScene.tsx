import type { SceneProps } from "../types";
import { Cooling } from "../primitives/Cooling";
import { Callout } from "../primitives/Annotations";
export default function AirflowScene({ variant, reducedMotion }: SceneProps) {
  const exhaust = variant === "exhaust" || variant === "review";
  return (
    <>
      <Cooling
        key={variant}
        front={["intake", "heatsink", "review"].includes(variant)}
        top={exhaust}
        rear={exhaust}
        heat={variant === "heat"}
        fins={variant !== "heat" && variant !== "intake"}
        reducedMotion={reducedMotion}
      />
      {variant === "heatsink" && (
        <Callout label="Fins" x={365} y={241} level={199} right={false} />
      )}
    </>
  );
}

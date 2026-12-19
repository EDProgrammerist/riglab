import type { ComponentType } from "react";
import type { SceneProps } from "./types";
import PcAnatomyScene from "./scenes/PcAnatomyScene";
import type { SceneKey } from "../content/types";
export const supportedVariants: Readonly<Record<SceneKey, readonly string[]>> =
  {
    "pc-anatomy": [
      "meet-system",
      "find-board",
      "compute",
      "keep-data-close",
      "supply-cool",
      "review",
    ],
    "cpu-basics": [
      "cpu-package",
      "fetch-decode",
      "execute",
      "cores-threads",
      "cache",
      "review",
    ],
    "gpu-frame": [
      "game-state",
      "cpu-work",
      "gpu-work",
      "frame-buffer",
      "display",
      "review",
    ],
    motherboard: [
      "board-map",
      "cpu-socket",
      "memory-slots",
      "expansion",
      "storage",
      "review",
    ],
    "memory-storage": ["storage", "load-to-ram", "access", "save", "review"],
    "power-supply": [
      "power-source",
      "psu",
      "power-paths",
      "capacity",
      "review",
    ],
    airflow: ["heat", "intake", "heatsink", "exhaust", "review"],
    "assemble-pc": [
      "prepare",
      "board-parts",
      "case-mount",
      "gpu-storage",
      "connections",
      "preflight",
      "review",
    ],
  };

const scenes: Partial<Record<SceneKey, ComponentType<SceneProps>>> = {
  "pc-anatomy": PcAnatomyScene,
};
export function resolveScene(key: string, variant: string) {
  if (!Object.hasOwn(scenes, key)) return;
  const scene = key as SceneKey;
  return supportedVariants[scene].includes(variant) ? scenes[scene] : undefined;
}

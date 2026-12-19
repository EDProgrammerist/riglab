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

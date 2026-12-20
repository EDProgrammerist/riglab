import type { SceneKey } from "../content/types";

// All coordinates are in the stage's 960 × 600 space. The wider shot includes
// callouts. The inspection point identifies the hardware when the user zooms.
type Shot = readonly [
  centerX: number,
  centerY: number,
  scale: number,
  inspectX: number,
  inspectY: number,
];
const overview: Shot = [480, 300, 1, 480, 300];
export const shots: Readonly<Record<SceneKey, Readonly<Record<string, Shot>>>> =
  {
    "pc-anatomy": {
      "meet-system": overview,
      "find-board": [421, 287, 1.17, 426, 237],
      compute: [449, 277, 1.1, 433, 244],
      "keep-data-close": [534, 287, 1.16, 505, 244],
      "supply-cool": [480, 305, 1.04, 436, 380],
      review: overview,
    },
    "cpu-basics": {
      "cpu-package": [480, 270, 1, 282, 273],
      "fetch-decode": [454, 274, 1.04, 344, 278],
      execute: [486, 262, 1.1, 498, 282],
      "cores-threads": [495, 269, 1.01, 595, 289],
      cache: [455, 264, 1.06, 401, 281],
      review: overview,
    },
    "gpu-frame": {
      "game-state": overview,
      "cpu-work": [455, 288, 1.04, 456, 246],
      "gpu-work": [483, 299, 1.09, 621, 247],
      "frame-buffer": [454, 299, 1.03, 262, 247],
      display: [510, 297, 1.04, 692, 248],
      review: overview,
    },
    motherboard: {
      "board-map": overview,
      "cpu-socket": [404, 289, 1.17, 402, 190],
      "memory-slots": [533, 286, 1.17, 610, 231],
      expansion: [418, 296, 1.17, 427, 397],
      storage: [383, 282, 1.21, 365, 296],
      review: overview,
    },
    "memory-storage": {
      storage: [500, 318, 1.01, 575, 450],
      "load-to-ram": [485, 300, 1.05, 494, 300],
      access: [446, 291, 1.01, 344, 165],
      save: [501, 303, 1.06, 518, 351],
      review: overview,
    },
    "power-supply": {
      "power-source": [310, 244, 1.56, 223, 263],
      psu: [385, 240, 1.32, 455, 251],
      "power-paths": [479, 262, 1.05, 627, 262],
      capacity: [456, 295, 1.02, 349, 445],
      review: overview,
    },
    airflow: {
      heat: [444, 327, 1.14, 405, 298],
      intake: [547, 325, 1.12, 642, 302],
      heatsink: [460, 321, 1.08, 403, 265],
      exhaust: [396, 306, 1.04, 346, 193],
      review: overview,
    },
    "assemble-pc": {
      prepare: overview,
      "board-parts": [490, 312, 1.11, 500, 264],
      "case-mount": [492, 296, 1.03, 665, 286],
      "gpu-storage": [465, 320, 1.06, 648, 367],
      connections: [494, 292, 1.04, 613, 345],
      preflight: [478, 299, 1.08, 676, 303],
      review: overview,
    },
  };

function isSceneKey(scene: string): scene is SceneKey {
  return Object.hasOwn(shots, scene);
}

export function frameFor(scene: string, variant: string) {
  const [cx, cy, scale, x, y] =
    isSceneKey(scene) && Object.hasOwn(shots[scene], variant)
      ? shots[scene][variant]
      : overview;
  const left = 480 - cx * scale,
    top = 300 - cy * scale;
  return {
    transform: `translate(${left} ${top}) scale(${scale})`,
    focusX: left + x * scale,
    focusY: top + y * scale,
  };
}

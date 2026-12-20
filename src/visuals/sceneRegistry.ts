import { lazy } from "react";
import type { ComponentType } from "react";
import type { SceneProps } from "./types";
import PcAnatomyScene from "./scenes/PcAnatomyScene";
import type { SceneKey } from "../content/types";
import { shots } from "./camera";

export const supportedVariants = {
  "pc-anatomy": Object.keys(shots["pc-anatomy"]),
  "cpu-basics": Object.keys(shots["cpu-basics"]),
  "gpu-frame": Object.keys(shots["gpu-frame"]),
  motherboard: Object.keys(shots["motherboard"]),
  "memory-storage": Object.keys(shots["memory-storage"]),
  "power-supply": Object.keys(shots["power-supply"]),
  airflow: Object.keys(shots["airflow"]),
  "assemble-pc": Object.keys(shots["assemble-pc"]),
} satisfies Record<SceneKey, readonly string[]>;

const scenes: Record<SceneKey, ComponentType<SceneProps>> = {
  "pc-anatomy": PcAnatomyScene,
  "cpu-basics": lazy(() => import("./scenes/CpuBasicsScene")),
  "gpu-frame": lazy(() => import("./scenes/GpuFrameScene")),
  motherboard: lazy(() => import("./scenes/MotherboardScene")),
  "memory-storage": lazy(() => import("./scenes/MemoryStorageScene")),
  "power-supply": lazy(() => import("./scenes/PowerSupplyScene")),
  airflow: lazy(() => import("./scenes/AirflowScene")),
  "assemble-pc": lazy(() => import("./scenes/AssemblePcScene")),
};
export function resolveScene(key: string, variant: string) {
  if (!Object.hasOwn(scenes, key)) return;
  const scene = key as SceneKey;
  return supportedVariants[scene].includes(variant) ? scenes[scene] : undefined;
}

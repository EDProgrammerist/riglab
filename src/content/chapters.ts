import type { ChapterId, SceneKey } from "./types";
export const chapters: Record<ChapterId, string> = {
  foundations: "Foundations",
  components: "Components",
  "build-cooling": "Build & Cooling",
};
export const order: readonly SceneKey[] = [
  "pc-anatomy",
  "cpu-basics",
  "gpu-frame",
  "motherboard",
  "memory-storage",
  "power-supply",
  "airflow",
  "assemble-pc",
];
export const chapterOrder: readonly ChapterId[] = [
  "foundations",
  "foundations",
  "foundations",
  "components",
  "components",
  "components",
  "build-cooling",
  "build-cooling",
];

import type { Lesson } from "./types";
import { anatomy } from "./lessons/pc-anatomy";
import { cpu } from "./lessons/cpu-basics";
import { gpu } from "./lessons/gpu-frame";
import { board } from "./lessons/motherboard";
import { memory } from "./lessons/memory-storage";
import { power } from "./lessons/power-supply";
import { airflow } from "./lessons/airflow";
import { assembly } from "./lessons/assemble-pc";
export const lessons: readonly Lesson[] = [
  anatomy,
  cpu,
  gpu,
  board,
  memory,
  power,
  airflow,
  assembly,
];
export function getLesson(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}
export function getNextLesson(id: string): Lesson | undefined {
  const index = lessons.findIndex((l) => l.id === id);
  return index < 0 ? undefined : lessons[index + 1];
}

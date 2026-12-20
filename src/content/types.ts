export type LessonId = string;
export type ChapterId = "foundations" | "components" | "build-cooling";
export type SceneKey =
  | "pc-anatomy"
  | "cpu-basics"
  | "gpu-frame"
  | "motherboard"
  | "memory-storage"
  | "power-supply"
  | "airflow"
  | "assemble-pc";

export interface SourceRef {
  title: string;
  url: string;
  reviewedOn: string; // YYYY-MM-DD
  supports: string;
}

export interface LessonStep {
  id: string;
  title: string;
  explanation: string;
  diagramDescription: string;
  seatedDescription?: string;
  scene: SceneKey;
  variant: string;
  durationMs: number;
}

export interface Lesson {
  id: LessonId;
  chapter: ChapterId;
  title: string;
  summary: string;
  estimatedMinutes: number;
  steps: readonly LessonStep[];
  takeaways: readonly string[];
  sources: readonly SourceRef[];
}

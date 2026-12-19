import { getLesson } from "../content";
export interface SavedProgress {
  version: 1;
  completedLessonIds: string[];
  theme: "system" | "light" | "dark";
}
const key = "riglab:v1";
function parse(value: unknown): SavedProgress {
  const defaults: SavedProgress = {
    version: 1,
    completedLessonIds: [],
    theme: "system",
  };
  if (
    !value ||
    typeof value !== "object" ||
    !("version" in value) ||
    value.version !== 1
  )
    return defaults;
  const ids: unknown[] =
    "completedLessonIds" in value && Array.isArray(value.completedLessonIds)
      ? value.completedLessonIds
      : [];
  const theme = "theme" in value ? value.theme : null;
  return {
    version: 1,
    theme: theme === "light" || theme === "dark" ? theme : "system",
    completedLessonIds: [
      ...new Set(
        ids.filter(
          (id): id is string => typeof id === "string" && !!getLesson(id),
        ),
      ),
    ],
  };
}
export function load(): { data: SavedProgress; available: boolean } {
  let value: unknown;
  try {
    value = JSON.parse(window.localStorage.getItem(key) ?? "null");
  } catch (error) {
    return { data: parse(null), available: error instanceof SyntaxError };
  }
  return { data: parse(value), available: true };
}
export function save(data: SavedProgress): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

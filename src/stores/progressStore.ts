import { create } from "zustand";
import { getLesson } from "../content";
import { load, save, type SavedProgress } from "./storage";
interface Progress extends ReturnType<typeof load> {
  markComplete: (id: string) => void;
  resetProgress: () => void;
  setTheme: (theme: SavedProgress["theme"]) => void;
}
export const useProgress = create<Progress>((set, get) => {
  function persist(change: Partial<SavedProgress>) {
    const data = { ...get().data, ...change };
    set({ data, available: save(data) });
  }
  return {
    ...load(),
    markComplete(id) {
      const ids = get().data.completedLessonIds;
      if (getLesson(id) && !ids.includes(id))
        persist({ completedLessonIds: [...ids, id] });
    },
    resetProgress: () => persist({ completedLessonIds: [] }),
    setTheme: (theme) => persist({ theme }),
  };
});

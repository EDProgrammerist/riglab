import type { Lesson } from "../types";
export const memory: Lesson = {
  id: "memory-storage",
  title: "Memory vs storage",
  chapter: "components",
  summary: "Track a game file through loading, editing and saving.",
  estimatedMinutes: 3,
  takeaways: [
    "RAM is a temporary working area. A saved file on the SSD persists without power.",
  ],
  sources: [
    {
      title: "Kingston · Memory and storage",
      supports: "Working memory and persistent files",
      url: "https://www.kingston.com/en/blog/pc-performance/difference-between-memory-storage",
      reviewedOn: "2026-12-19",
    },
  ],
  steps: [
    {
      id: "storage",
      title: "Start with a file",
      explanation:
        "Before the game starts, the SSD holds the level file. Its contents persist even while the computer is off.",
      diagramDescription:
        "A level file sits on the SSD with an empty working area above.",
      scene: "memory-storage",
      variant: "storage",
      durationMs: 10000,
    },
    {
      id: "load-to-ram",
      title: "Load a copy",
      explanation:
        "When the level loads, the program can read data into RAM. Reading a file does not remove the original from storage.",
      diagramDescription: "An arrow copies the file from SSD to RAM.",
      scene: "memory-storage",
      variant: "load-to-ram",
      durationMs: 11000,
    },
    {
      id: "access",
      title: "Change the working copy",
      explanation:
        "As you play, the CPU can update a position in working memory. The saved position can still be different.",
      diagramDescription:
        "The CPU updates the RAM copy while the SSD keeps its earlier value.",
      scene: "memory-storage",
      variant: "access",
      durationMs: 10000,
    },
    {
      id: "save",
      title: "Save progress",
      explanation:
        "When a local save finishes writing to persistent storage, the updated position can be retrieved next time. The game need only save the relevant state.",
      diagramDescription:
        "A save arrow carries the new position down to the SSD.",
      scene: "memory-storage",
      variant: "save",
      durationMs: 13000,
    },
    {
      id: "review",
      title: "Close the game",
      explanation:
        "After power is removed, ordinary RAM loses its contents. The saved position remains available on the SSD for the next session.",
      diagramDescription:
        "The working copy disappears and the saved file remains.",
      scene: "memory-storage",
      variant: "review",
      durationMs: 11000,
    },
  ],
};

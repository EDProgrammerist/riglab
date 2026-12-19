import type { Lesson } from "../types";
export const cpu: Lesson = {
  id: "cpu-basics",
  title: "How a CPU works",
  chapter: "foundations",
  summary: "Follow a simple instruction through the processor.",
  estimatedMinutes: 4,
  takeaways: [
    "Instructions describe operations. Cores run them and caches keep useful data near those cores.",
  ],
  sources: [
    {
      title: "Intel · Threads",
      supports: "Parallel instruction streams on processor cores",
      url: "https://www.intel.com/content/www/us/en/gaming/resources/hyper-threading.html",
      reviewedOn: "2026-12-19",
    },
    {
      title: "AWS · CPU architecture",
      supports: "Instruction stages, cores, registers and cache",
      url: "https://aws.amazon.com/what-is/cpu/",
      reviewedOn: "2026-12-19",
    },
  ],
  steps: [
    {
      id: "cpu-package",
      title: "The CPU package",
      explanation:
        "The square package fits a compatible motherboard socket. Inside, processing cores run the instructions that make up a program.",
      diagramDescription:
        "A processor package opens into a schematic view of two cores.",
      scene: "cpu-basics",
      variant: "cpu-package",
      durationMs: 11000,
    },
    {
      id: "fetch-decode",
      title: "Fetch and decode",
      explanation:
        "Suppose a game needs to add a movement offset to a position. The processor fetches an instruction and decodes which operation and inputs it calls for.",
      diagramDescription: "An ADD instruction passes from fetch to decode.",
      scene: "cpu-basics",
      variant: "fetch-decode",
      durationMs: 13000,
    },
    {
      id: "execute",
      title: "Execute the addition",
      explanation:
        "An arithmetic unit adds the two inputs. In this example a position of 3 plus an offset of 2 gives 5. A register can hold the result.",
      diagramDescription:
        "Two inputs enter the arithmetic unit and 5 appears in a register.",
      scene: "cpu-basics",
      variant: "execute",
      durationMs: 12000,
    },
    {
      id: "cores-threads",
      title: "Cores and threads",
      explanation:
        "A thread is a sequence of work a processor can run. Two cores can work on separate threads at once if the program has independent work ready.",
      diagramDescription: "Two threads travel through separate cores.",
      scene: "cpu-basics",
      variant: "cores-threads",
      durationMs: 12000,
    },
    {
      id: "cache",
      title: "Reuse data with cache",
      explanation:
        "A cache holds copies of data or instructions near a core. When a needed value is already there, the processor can avoid a longer trip to main memory.",
      diagramDescription:
        "A short route connects a core to cache above the RAM path.",
      scene: "cpu-basics",
      variant: "cache",
      durationMs: 13000,
    },
    {
      id: "review",
      title: "Trace an instruction",
      explanation:
        "Follow fetch, decode and execute again. These are logical stages. Real processors can overlap work on many instructions.",
      diagramDescription: "The three stages connect in order within a core.",
      scene: "cpu-basics",
      variant: "review",
      durationMs: 11000,
    },
  ],
};

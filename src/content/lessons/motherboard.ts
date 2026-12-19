import type { Lesson } from "../types";
export const board: Lesson = {
  id: "motherboard",
  title: "Motherboard and compatibility",
  chapter: "components",
  summary: "Learn which connections matter when choosing parts for a board.",
  estimatedMinutes: 4,
  takeaways: [
    "Check each part against the exact board model and its support lists.",
  ],
  sources: [
    {
      title: "Intel · Motherboards",
      supports: "Socket support, memory families, PCIe and storage interfaces",
      url: "https://www.intel.com/content/www/us/en/gaming/resources/how-to-choose-a-motherboard.html",
      reviewedOn: "2026-12-19",
    },
  ],
  steps: [
    {
      id: "board-map",
      title: "Read the board",
      explanation:
        "Look for a square processor socket, a bank of narrow memory slots and the long expansion slots. Layouts vary, so use the board manual as your map.",
      diagramDescription:
        "An example board separates the socket, memory bank, expansion and M.2 positions.",
      scene: "motherboard",
      variant: "board-map",
      durationMs: 13000,
    },
    {
      id: "cpu-socket",
      title: "Match the CPU",
      explanation:
        "The CPU package must match the socket. Even with the same socket, check the board’s processor support list and required firmware version.",
      diagramDescription: "A CPU aligns over the square socket.",
      scene: "motherboard",
      variant: "cpu-socket",
      durationMs: 12000,
    },
    {
      id: "memory-slots",
      title: "Identify memory slots",
      explanation:
        "DIMMs are memory modules. A DDR5 slot is designed for DDR5 memory. Check the supported module specifications and slot order in the manual.",
      diagramDescription:
        "A memory module lines up with one of the narrow DIMM slots.",
      scene: "motherboard",
      variant: "memory-slots",
      durationMs: 12000,
    },
    {
      id: "expansion",
      title: "Locate expansion",
      explanation:
        "A graphics card connects through a PCI Express slot. The long slot is a clue, but its length alone does not tell you how many lanes are connected.",
      diagramDescription:
        "A long graphics card lines up with the expansion slot.",
      scene: "motherboard",
      variant: "expansion",
      durationMs: 13000,
    },
    {
      id: "storage",
      title: "Check storage",
      explanation:
        "An M.2 SSD can mount directly on the board. Check supported lengths and interfaces because an M.2 shape alone does not guarantee a match.",
      diagramDescription:
        "A slim SSD spans the M.2 connector and mounting point.",
      scene: "motherboard",
      variant: "storage",
      durationMs: 12000,
    },
    {
      id: "review",
      title: "Read before choosing",
      explanation:
        "Point to each connector and name the part that belongs there. For a real build, compare the board manual and support lists with the exact parts.",
      diagramDescription:
        "The four connectors are paired with their component names.",
      scene: "motherboard",
      variant: "review",
      durationMs: 12000,
    },
  ],
};

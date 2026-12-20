import type { Lesson } from "../types";
export const assembly: Lesson = {
  id: "assemble-pc",
  title: "Assemble the system (conceptual)",
  chapter: "build-cooling",
  summary: "Plan a build by grouping parts and checking dependencies.",
  estimatedMinutes: 4,
  takeaways: [
    "Use the manuals for your exact parts. The illustrated sequence is one possible plan.",
  ],
  sources: [
    {
      title: "Intel · Building a gaming PC",
      supports: "Component roles, mounting, assembly order and connections",
      url: "https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html",
      reviewedOn: "2026-12-19",
    },
    {
      title: "Intel · Motherboards",
      supports: "Socket support, memory families, PCIe and storage interfaces",
      url: "https://www.intel.com/content/www/us/en/gaming/resources/how-to-choose-a-motherboard.html",
      reviewedOn: "2026-12-19",
    },
    {
      title: "Intel · Power supplies",
      supports: "Conversion, power connectors and capacity",
      url: "https://www.intel.com/content/www/us/en/gaming/resources/power-supply.html",
      reviewedOn: "2026-12-19",
    },
  ],
  steps: [
    {
      id: "prepare",
      title: "Prepare the workspace",
      explanation:
        "Gather the case, board and component manuals. Compare support lists, mounting positions and clearances before planning the order. This overview is conceptual.",
      diagramDescription: "The empty case sits beside a board and checklist.",
      scene: "assemble-pc",
      variant: "prepare",
      durationMs: 13000,
    },
    {
      id: "board-parts",
      title: "Plan board components",
      explanation:
        "Identify the CPU, memory, cooler and M.2 locations. Some are easier to reach before the motherboard enters the case. Cooler hardware can affect the order.",
      diagramDescription:
        "Compare the CPU, two memory modules and M.2 SSD above the board with their seated positions.",
      seatedDescription:
        "The CPU is seated in its socket, the two memory modules in parallel slots and the SSD below the CPU.",
      scene: "assemble-pc",
      variant: "board-parts",
      durationMs: 13000,
    },
    {
      id: "case-mount",
      title: "Match mounting points",
      explanation:
        "The case supports the motherboard at specific points. Compare its standoff layout with the board holes and the case instructions.",
      diagramDescription:
        "Board mounting holes line up with highlighted case supports.",
      scene: "assemble-pc",
      variant: "case-mount",
      durationMs: 12000,
    },
    {
      id: "gpu-storage",
      title: "Allow room for cards",
      explanation:
        "Check graphics card length and thickness against case space and drive locations. Plan access to storage before a large card covers the area.",
      diagramDescription:
        "A graphics card spans the expansion area below the drive.",
      scene: "assemble-pc",
      variant: "gpu-storage",
      durationMs: 12000,
    },
    {
      id: "connections",
      title: "Map connections",
      explanation:
        "Use the exact PSU, graphics card and board manuals to identify required power connections. Check the case and cooler guides for fan and front panel leads.",
      diagramDescription:
        "Conceptual lines identify the board, graphics and fan connection groups.",
      scene: "assemble-pc",
      variant: "connections",
      durationMs: 13000,
    },
    {
      id: "preflight",
      title: "Review before startup",
      explanation:
        "Compare the assembly with each manual before startup. Review mounting, cooler attachment, required connections and fan clearance. Resolve uncertainties with the manufacturer.",
      diagramDescription:
        "A checklist beside the case covers mounting, connections and fan clearance.",
      scene: "assemble-pc",
      variant: "preflight",
      durationMs: 14000,
    },
    {
      id: "review",
      title: "Review the plan",
      explanation:
        "Trace the order from loose components to a mounted board, expansion card and final checks. Your hardware documentation determines the actual sequence.",
      diagramDescription:
        "The finished cutaway shows how the parts fit inside the enclosure.",
      scene: "assemble-pc",
      variant: "review",
      durationMs: 13000,
    },
  ],
};

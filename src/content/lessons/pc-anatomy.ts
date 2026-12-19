import type { Lesson } from "../types";
export const anatomy: Lesson = {
  id: "pc-anatomy",
  title: "Inside a gaming PC",
  chapter: "foundations",
  summary: "Trace how the parts inside a desktop work together to run a game.",
  estimatedMinutes: 4,
  takeaways: [
    "A frame depends on a whole system, from stored files to cooling.",
  ],
  sources: [
    {
      title: "Intel · Unreal Engine profiling",
      supports: "Game logic and CPU submission of rendering work",
      url: "https://www.intel.com/content/www/us/en/developer/articles/technical/unreal-engine-optimization-profiling-fundamentals.html",
      reviewedOn: "2026-12-19",
    },
    {
      title: "Intel · Power supplies",
      supports: "Conversion, power connectors and capacity",
      url: "https://www.intel.com/content/www/us/en/gaming/resources/power-supply.html",
      reviewedOn: "2026-12-19",
    },
    {
      title: "Microsoft · Direct3D pipeline",
      supports: "Vertex processing, rasterization and pixel shading",
      url: "https://learn.microsoft.com/en-us/windows/win32/direct3d11/overviews-direct3d-11-graphics-pipeline",
      reviewedOn: "2026-12-19",
    },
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
      title: "Kingston · Memory and storage",
      supports: "Working memory and persistent files",
      url: "https://www.kingston.com/en/blog/pc-performance/difference-between-memory-storage",
      reviewedOn: "2026-12-19",
    },
    {
      title: "Intel · PC cooling",
      supports: "Heat transfer, processor cooling and case ventilation",
      url: "https://www.intel.com/content/www/us/en/gaming/resources/pc-cooling-the-importance-of-keeping-your-pc-cool.html",
      reviewedOn: "2026-12-19",
    },
  ],
  steps: [
    {
      id: "meet-system",
      title: "Meet the system",
      explanation:
        "Imagine opening a game. Inside the case, several parts share the work of getting a scene onto your screen. Start by locating the large board and the long graphics card.",
      diagramDescription:
        "A side cutaway reveals the board and graphics card inside the case.",
      scene: "pc-anatomy",
      variant: "meet-system",
      durationMs: 14000,
    },
    {
      id: "find-board",
      title: "Find the board",
      explanation:
        "The motherboard is the large circuit board behind the other parts. Its socket holds the CPU and its slots connect memory and expansion cards.",
      diagramDescription:
        "The board links the processor socket to memory and expansion slots.",
      scene: "pc-anatomy",
      variant: "find-board",
      durationMs: 12000,
    },
    {
      id: "compute",
      title: "Share the work",
      explanation:
        "The CPU runs game logic, such as deciding where a player moves. The graphics processing unit (GPU) turns drawing commands into pixels.",
      diagramDescription: "The CPU and graphics card stand out together.",
      scene: "pc-anatomy",
      variant: "compute",
      durationMs: 12000,
    },
    {
      id: "keep-data-close",
      title: "Keep data close",
      explanation:
        "An SSD keeps the game files when power is off. As you play, data can be copied into RAM, the temporary workspace for running programs.",
      diagramDescription: "A dashed path traces a copy from the SSD to RAM.",
      scene: "pc-anatomy",
      variant: "keep-data-close",
      durationMs: 12000,
    },
    {
      id: "supply-cool",
      title: "Supply and cool",
      explanation:
        "The power supply unit (PSU) feeds the electronics. As parts do work they release heat. Coolers and case fans help move that heat away.",
      diagramDescription:
        "The power supply and cooling fan are marked at opposite ends of the case.",
      scene: "pc-anatomy",
      variant: "supply-cool",
      durationMs: 12000,
    },
    {
      id: "review",
      title: "Review the build",
      explanation:
        "Find the SSD, RAM, CPU and GPU in order. Now find the board connecting them and the power and cooling systems that support them.",
      diagramDescription:
        "The complete system labels the board, CPU, GPU, RAM, SSD, PSU and fan.",
      scene: "pc-anatomy",
      variant: "review",
      durationMs: 11000,
    },
  ],
};

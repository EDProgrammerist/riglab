import type { Lesson } from "../types";
export const power: Lesson = {
  id: "power-supply",
  title: "How power reaches components",
  chapter: "components",
  summary: "Distinguish power conversion, distribution and capacity.",
  estimatedMinutes: 3,
  takeaways: ["Check power capacity and connector requirements separately."],
  sources: [
    {
      title: "Corsair · PSU efficiency",
      supports: "AC input and DC output",
      url: "https://help.corsair.com/hc/en-us/articles/14641912717453-PSU-Efficiency-Ratings-Explained",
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
      id: "power-source",
      title: "Trace the input",
      explanation:
        "A desktop power supply takes alternating current from a wall outlet. The wavy line represents the changing direction of AC.",
      diagramDescription:
        "A wave runs from a wall source toward a sealed power supply.",
      scene: "power-supply",
      variant: "power-source",
      durationMs: 11000,
    },
    {
      id: "psu",
      title: "Convert to DC",
      explanation:
        "The PSU converts the input into direct current for the computer. The straight line represents a DC output. The unit stays closed.",
      diagramDescription:
        "The supply separates a wavy input from straight output lines.",
      scene: "power-supply",
      variant: "psu",
      durationMs: 12000,
    },
    {
      id: "power-paths",
      title: "Follow the branches",
      explanation:
        "Power reaches the board and CPU through dedicated connections. A graphics card can also need extra power beyond what the board slot provides.",
      diagramDescription:
        "Separate conceptual paths lead to the board, CPU supply and graphics card.",
      scene: "power-supply",
      variant: "power-paths",
      durationMs: 12000,
    },
    {
      id: "capacity",
      title: "Understand capacity",
      explanation:
        "A wattage rating describes output capacity. The system draws power according to demand. Check the requirements of the entire build and its connectors.",
      diagramDescription:
        "A demand bar occupies only part of an illustrative capacity outline.",
      scene: "power-supply",
      variant: "capacity",
      durationMs: 13000,
    },
    {
      id: "review",
      title: "Check both requirements",
      explanation:
        "Trace the supply to the board and graphics card. A suitable wattage alone cannot tell you whether the required connections are present.",
      diagramDescription:
        "The complete distribution map separates capacity from connection checks.",
      scene: "power-supply",
      variant: "review",
      durationMs: 12000,
    },
  ],
};

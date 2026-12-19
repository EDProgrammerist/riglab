import type { Lesson } from "../types";
export const airflow: Lesson = {
  id: "airflow",
  title: "How a PC stays cool",
  chapter: "build-cooling",
  summary: "Follow heat from a processor to the air outside a case.",
  estimatedMinutes: 3,
  takeaways: [
    "A cooler transfers heat to air. Case airflow helps replace warmed air.",
  ],
  sources: [
    {
      title: "Intel · Thermal management",
      supports: "Heatsink transfer and case ventilation",
      url: "https://www.intel.com/content/www/us/en/support/articles/000006744/processors/intel-processors.html",
      reviewedOn: "2026-12-19",
    },
    {
      title: "Noctua · Airflow setups",
      supports: "Example front intake with rear and top exhaust",
      url: "https://www.noctua.at/en/support/faqs/airflow-guide-setup-ideas",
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
      id: "heat",
      title: "Locate the heat",
      explanation:
        "The CPU and GPU release heat while running. A cooling system moves heat away from these components so it does not build up around them.",
      diagramDescription:
        "Heat marks appear near the processor and graphics card.",
      scene: "airflow",
      variant: "heat",
      durationMs: 12000,
    },
    {
      id: "intake",
      title: "Bring air in",
      explanation:
        "In this example the front fans pull room air into the case. The arrows show direction only. Other case layouts can use different paths.",
      diagramDescription:
        "Blue arrows enter through the front panel on the right.",
      scene: "airflow",
      variant: "intake",
      durationMs: 12000,
    },
    {
      id: "heatsink",
      title: "Spread the heat",
      explanation:
        "A CPU air cooler conducts heat into a heatsink. Its fins expose more surface to passing air, which carries heat away.",
      diagramDescription:
        "Fins above the CPU transfer heat to a passing stream.",
      scene: "airflow",
      variant: "heatsink",
      durationMs: 11000,
    },
    {
      id: "exhaust",
      title: "Move air out",
      explanation:
        "In this layout rear and top fans push warmed air out. Actual flow depends on the case, fans and obstructions.",
      diagramDescription: "Amber arrows leave at the rear and roof.",
      scene: "airflow",
      variant: "exhaust",
      durationMs: 10000,
    },
    {
      id: "review",
      title: "Follow the path",
      explanation:
        "Start at the intake, pass the cooler and finish at the exhaust. This sketch shows the intended path without predicting temperatures.",
      diagramDescription:
        "Intake, heatsink and exhaust arrows form a conceptual cooling path.",
      scene: "airflow",
      variant: "review",
      durationMs: 12000,
    },
  ],
};

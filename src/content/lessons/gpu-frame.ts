import type { Lesson } from "../types";
export const gpu: Lesson = {
  id: "gpu-frame",
  title: "How a game renders a frame",
  chapter: "foundations",
  summary: "Follow a triangle from game logic to a displayed image.",
  estimatedMinutes: 4,
  takeaways: [
    "Rendering produces an image. Presentation makes that image available for display.",
  ],
  sources: [
    {
      title: "Intel · Unreal Engine profiling",
      supports: "Game logic and CPU submission of rendering work",
      url: "https://www.intel.com/content/www/us/en/developer/articles/technical/unreal-engine-optimization-profiling-fundamentals.html",
      reviewedOn: "2026-12-19",
    },
    {
      title: "Microsoft · Direct3D pipeline",
      supports: "Vertex processing, rasterization and pixel shading",
      url: "https://learn.microsoft.com/en-us/windows/win32/direct3d11/overviews-direct3d-11-graphics-pipeline",
      reviewedOn: "2026-12-19",
    },
    {
      title: "Microsoft · DXGI",
      supports: "Back buffers, presentation and display outputs",
      url: "https://learn.microsoft.com/en-us/windows/win32/direct3ddxgi/d3d10-graphics-programming-guide-dxgi",
      reviewedOn: "2026-12-19",
    },
  ],
  steps: [
    {
      id: "game-state",
      title: "Update the scene",
      explanation:
        "Imagine a rotating triangular sign. Game code updates its angle and the camera position before drawing the new view.",
      diagramDescription:
        "The game state shows a sign tilted relative to its previous pose.",
      scene: "gpu-frame",
      variant: "game-state",
      durationMs: 11000,
    },
    {
      id: "cpu-work",
      title: "Prepare the draw",
      explanation:
        "In this simplified example, the CPU runs code that submits a draw command with geometry and settings for the sign.",
      diagramDescription: "A draw command moves from the CPU toward the GPU.",
      scene: "gpu-frame",
      variant: "cpu-work",
      durationMs: 11000,
    },
    {
      id: "gpu-work",
      title: "Shade the triangle",
      explanation:
        "The GPU transforms vertices into position. Rasterization finds the pixel samples the triangle covers, and a pixel shader can supply color.",
      diagramDescription: "A wire triangle becomes a grid of shaded samples.",
      scene: "gpu-frame",
      variant: "gpu-work",
      durationMs: 12000,
    },
    {
      id: "frame-buffer",
      title: "Build a frame",
      explanation:
        "Drawing can combine many objects into a render target. Here the finished image occupies a back buffer while a previous image is still visible.",
      diagramDescription:
        "A shaded sign sits in the back buffer beside an earlier frame.",
      scene: "gpu-frame",
      variant: "frame-buffer",
      durationMs: 12000,
    },
    {
      id: "display",
      title: "Present the image",
      explanation:
        "The application requests presentation. The display system can now show the new image. Timing and buffering depend on the presentation mode.",
      diagramDescription: "The new sign reaches the monitor from the buffer.",
      scene: "gpu-frame",
      variant: "display",
      durationMs: 12000,
    },
    {
      id: "review",
      title: "Follow the frame",
      explanation:
        "Trace the updated angle through the draw command, shaded pixels and presented image. This example isolates one frame even though work can overlap.",
      diagramDescription:
        "Game state, CPU, GPU, buffer and screen form a single illustrated sequence.",
      scene: "gpu-frame",
      variant: "review",
      durationMs: 13000,
    },
  ],
};

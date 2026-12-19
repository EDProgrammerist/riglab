import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    {
      name: "preview-asset-404",
      configurePreviewServer(server) {
        server.middlewares.use((req, _res, next) => {
          // Vite uses the Accept header to decide which paths receive the SPA fallback.
          if (/^\/(assets|fonts)\//.test(req.url ?? ""))
            req.headers.accept = "application/octet-stream";
          next();
        });
      },
    },
  ],
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.ts?(x)"],
  },
});

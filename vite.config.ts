import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// base "./" so the build works both as a GitHub user site
// (ibro-3.github.io) and as a project page — no absolute asset paths.
export default defineConfig({
  base: "./",
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.mjs"],
  },
});

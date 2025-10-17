import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    coverage: {
      reporter: ["text", "json", "html"],
      include: ["lib/**/*.ts"],
      exclude: ["**/*.d.ts", "**/*.test.tsx"]
    }
  }
});

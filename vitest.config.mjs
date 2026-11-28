import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Quasar's build defines the `src` and `boot` import aliases. Vitest does not read
// quasar.config.js, so the aliases that stores import are repeated here.
export default defineConfig({
  resolve: {
    alias: {
      src: fileURLToPath(new URL("./src", import.meta.url)),
      boot: fileURLToPath(new URL("./src/boot", import.meta.url)),
    },
  },
  test: {
    include: ["src/**/*.{spec,test}.js"],
  },
});

import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        // Coalesce small, side-effect-safe shader chunks to reduce request fan-out.
        // Keep this conservative and validate the production preview in CI.
        experimentalMinChunkSize: 10_000
      },
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        game: fileURLToPath(new URL("./game.html", import.meta.url))
      }
    }
  }
});

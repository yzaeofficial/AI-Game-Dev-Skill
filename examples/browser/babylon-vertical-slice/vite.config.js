import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        game: fileURLToPath(new URL("./game.html", import.meta.url))
      },
      output: {
        manualChunks(id) {
          const coreMarker = "/node_modules/@babylonjs/core/";
          const coreIndex = id.indexOf(coreMarker);
          if (coreIndex !== -1) {
            const modulePath = id.slice(coreIndex + coreMarker.length);
            const [area, subarea] = modulePath.split("/");
            if (area === "Materials") {
              return "babylon-materials";
            }
            return `babylon-${area.toLowerCase()}`;
          }
          if (id.includes("/node_modules/@babylonjs/havok/")) {
            return "babylon-havok";
          }
        }
      }
    }
  }
});

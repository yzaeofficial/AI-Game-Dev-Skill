import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const coreMarker = "/node_modules/@babylonjs/core/";
          const coreIndex = id.indexOf(coreMarker);
          if (coreIndex !== -1) {
            const modulePath = id.slice(coreIndex + coreMarker.length);
            const [area, subarea] = modulePath.split("/");
            if (area === "Materials") {
              return `babylon-materials-${(subarea || "base").toLowerCase()}`;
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

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// En GitHub Pages el sitio vive en /cote_fwp/
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/cote_fwp/" : "/",
  plugins: [react()],
}));

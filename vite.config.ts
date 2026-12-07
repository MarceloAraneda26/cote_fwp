import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// En GitHub Pages el sitio vive en /cote_fwp/
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/cote_fwp/" : "/",
  plugins: [react()],
}));

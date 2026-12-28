import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Relative paths work both on a local server and GitHub Pages repository subpaths.
export default defineConfig({
  base: "./",
  plugins: [tailwindcss()],
});

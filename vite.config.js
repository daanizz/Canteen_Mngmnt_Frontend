// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Ensure 'base' is correctly set for local development
  base: "/",
  // Other configurations...
});

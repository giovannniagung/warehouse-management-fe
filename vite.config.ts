import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";

// Backend hanya mengizinkan CORS dari port 5174.
export default defineConfig({
  plugins: [tanstackStart({ spa: { enabled: true } }), react()],
  server: { port: 5174 },
  preview: { port: 5174 },
});

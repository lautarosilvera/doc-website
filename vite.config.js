import { defineConfig } from "vite";

export default defineConfig({
  appType: "spa",
  server: { port: 5175, strictPort: true },
  preview: { port: 5175, strictPort: true },
});

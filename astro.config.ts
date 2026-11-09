import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// Fully static one-page site — no adapter, no server output.
export default defineConfig({
  site: "https://arisuna.dev",
  integrations: [react()],
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});

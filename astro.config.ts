import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// Fully static site — no adapter, no server output.
// Live Roblox stats go through same-origin proxies (nginx in production).
export default defineConfig({
  site: "https://arisuna.dev",
  integrations: [react()],
  vite: {
    server: {
      allowedHosts: true,
      proxy: {
        "/roblox-games": {
          target: "https://games.roblox.com",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/roblox-games/, ""),
        },
        "/roblox-thumbs": {
          target: "https://thumbnails.roblox.com",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/roblox-thumbs/, ""),
        },
        "/roblox-icon": {
          target: "https://tr.rbxcdn.com",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/roblox-icon/, ""),
        },
      },
    },
  },
});

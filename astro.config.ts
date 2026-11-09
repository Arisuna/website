import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://arisuna.dev",
  integrations: [react()],
  vite: {
    server: {
      allowedHosts: true,
      watch: { usePolling: true, interval: 300 },
      // Vite 7: HMR websocket options live under server.ws
      ws: {
        protocol: "ws",
        host: "127.0.0.1",
        clientPort: 4330,
        port: 4330,
      },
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
        "/roblox-avatar": {
          target: "https://thumbnails.roblox.com",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/roblox-avatar/, ""),
        },
      },
    },
  },
});

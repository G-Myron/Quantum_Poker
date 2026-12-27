import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In development, Vite serves React and forwards game traffic to the backend,
// so the browser sees a single origin and you need no CORS setup.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3000",
      "/socket.io": { target: "http://localhost:3000", ws: true },
    },
  },
});

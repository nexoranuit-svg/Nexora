import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: { three: ["three"], supabase: ["@supabase/supabase-js"], react: ["react", "react-dom", "react-router-dom"] },
      },
    },
  },
});

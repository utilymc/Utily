import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The pages live one folder up (../en, ../de); the viewer only reads them.
export default defineConfig({
  plugins: [react()],
  server: { port: 5178, fs: { allow: [".."] } },
});

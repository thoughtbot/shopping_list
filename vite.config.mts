import { defineConfig } from "vite";
import path from "path";
import dns from "dns";

import RubyPlugin from "vite-plugin-ruby";

export default defineConfig({
  server: {
    host: "localhost",
    port: 3000,
  },
  resolve: {
    alias: {
      "@views": path.resolve(__dirname, "app/views"),
      "@javascript": path.resolve(__dirname, "app/javascript"),
    },
  },
  plugins: [RubyPlugin()],
});

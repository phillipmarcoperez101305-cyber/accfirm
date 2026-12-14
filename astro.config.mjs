import { defineConfig } from "astro/config";
import node from "@astrojs/node";

export default defineConfig({
  adapter: node({ mode: "standalone" }),
  server: { port: 3000 },
  vite: {
    server: {
      fs: { deny: ["**/.env", "**/.env.*", "**/*.{crt,pem}", "**/.git/**", "**/*.sqlite*"] },
    },
  },
  trailingSlash: "always",
  devToolbar: { enabled: false },
});

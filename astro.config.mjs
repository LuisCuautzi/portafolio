// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://gerardo-cuautzi.lsanchezcuautzi.workers.dev/",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});
// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

import react from "@astrojs/react";
import { SITE } from "./src/data/site";

const EXCLUDED_PAGES = [
  `${SITE.url}/aviso-de-privacidad`,
  `${SITE.url}/terminos-y-condiciones`,
];

export default defineConfig({
  site: SITE.url,
  trailingSlash: "never",
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    react(),
    sitemap({
      filter: (page) => !EXCLUDED_PAGES.includes(page),
    }),
  ],
});

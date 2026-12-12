// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mesoarc.metehanariman.com",
  build: {
    // Preserve src/pages layout: /privacy.html, /terms.html, /support.html
    // and /tr/index.html, /tr/privacy.html, etc.
    format: "preserve",
  },
});

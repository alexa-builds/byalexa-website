// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
// Netlify supplies URL automatically. Set PUBLIC_SITE_URL for a custom canonical domain.
const site = process.env.PUBLIC_SITE_URL || process.env.URL;
export default defineConfig({
  ...(site ? { site } : {}),
  output: "static",
  trailingSlash: "always",
});

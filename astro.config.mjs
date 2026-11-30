import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

// English primary, Dutch secondary. Dutch routes come in a later increment;
// the i18n config is here from the start so URLs never have to change.
//
// The site is static apart from the form endpoints, which opt out of prerendering
// individually. Nothing else is rendered on demand.
export default defineConfig({
  site: "https://example.invalid", // replace with the real domain before launch
  // "passthrough" because the site has no processed images. Left unset, the adapter
  // asks for a Cloudflare Images binding that nothing here uses, and the first deploy
  // fails on a binding nobody asked for.
  adapter: cloudflare({ imageService: "passthrough" }),
  output: "static",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "nl"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: "always",
  },
});

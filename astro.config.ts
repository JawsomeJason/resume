import { defineConfig, fontProviders } from "astro/config";
import resume from "./resume.config.ts";

const { origin, pathname } = new URL(resume.site.url);

export default defineConfig({
  site: origin,
  base: pathname,
  build: { inlineStylesheets: "always" },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Antonio",
      cssVariable: "--font-display",
      fallbacks: ["Arial Narrow", "sans-serif"],
      options: { variants: [{ src: ["./src/fonts/antonio.woff2"], weight: "100 700", style: "normal" }] },
    },
    {
      provider: fontProviders.local(),
      name: "Lato",
      cssVariable: "--font-body",
      fallbacks: ["sans-serif"],
      options: { variants: [{ src: ["./src/fonts/lato.woff2"], weight: 300, style: "normal" }] },
    },
  ],
});

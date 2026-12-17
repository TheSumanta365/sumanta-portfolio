import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vite";
const site = process.env.SITE_URL || process.env.CF_PAGES_URL;
const origin = site ? new URL(site).origin : "";
export default defineConfig(() => ({
  build: { assetsInlineLimit: 0 },
  plugins: [
    react(),
    tailwind(),
    {
      name: "portfolio-metadata",
      transformIndexHtml(html) {
        if (!origin) return html;
        return html
          .replaceAll('content="/sumanta-', 'content="' + origin + "/sumanta-")
          .replace(
            "</head>",
            '<link rel="canonical" href="' + origin + '/"></head>',
          );
      },
      generateBundle() {
        if (origin)
          this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source:
              '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
              origin +
              "/</loc></url></urlset>",
          });
      },
    },
  ],
}));

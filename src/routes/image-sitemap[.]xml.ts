import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/image-sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const url = process.env.SUPABASE_URL!;
        const key = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY!;
        const sb = createClient(url, key);

        const { data: products } = await sb
          .from("products")
          .select("id, name, images, category");

        const entries = (products ?? [])
          .filter((p) => Array.isArray(p.images) && p.images.length)
          .map((p) => {
            const imgs = (p.images as string[])
              .map(
                (img) =>
                  `    <image:image><image:loc>${escapeXml(img)}</image:loc><image:title>${escapeXml(
                    p.name,
                  )}</image:title><image:caption>${escapeXml(`${p.name} — ${p.category ?? "plants"}`)}</image:caption></image:image>`,
              )
              .join("\n");
            return `  <url><loc>${SITE_URL}/products/${p.id}</loc>\n${imgs}\n  </url>`;
          });

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join("\n")}
</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});

function escapeXml(s: string) {
  return (s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const url = process.env.SUPABASE_URL!;
        const key = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY!;
        const sb = createClient(url, key);

        const [{ data: products }, { data: cats }] = await Promise.all([
          sb.from("products").select("id, updated_at"),
          sb.from("categories").select("slug"),
        ]);

        const staticPaths = [
          { p: "/", pri: "1.0", cf: "weekly" },
          { p: "/products", pri: "0.9", cf: "daily" },
          { p: "/master-list", pri: "0.8", cf: "weekly" },
          { p: "/about", pri: "0.6", cf: "monthly" },
          { p: "/contact", pri: "0.6", cf: "monthly" },
        ];

        const urls: string[] = [];
        for (const s of staticPaths) {
          urls.push(`  <url><loc>${SITE_URL}${s.p}</loc><changefreq>${s.cf}</changefreq><priority>${s.pri}</priority></url>`);
        }
        for (const c of cats ?? []) {
          urls.push(`  <url><loc>${SITE_URL}/products?category=${encodeURIComponent(c.slug)}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`);
        }
        for (const p of products ?? []) {
          const lm = p.updated_at ? `<lastmod>${new Date(p.updated_at).toISOString()}</lastmod>` : "";
          urls.push(`  <url><loc>${SITE_URL}/products/${p.id}</loc>${lm}<changefreq>weekly</changefreq><priority>0.7</priority></url>`);
        }

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});

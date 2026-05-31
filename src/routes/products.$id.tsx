import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useState } from "react";
import { MessageCircle, Phone, Plus, Leaf, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useQuoteBag } from "@/components/site/quote-bag-context";
import { waLink } from "@/lib/site-config";
import { toast } from "sonner";

import { abs, SITE_URL, SITE_NAME } from "@/lib/seo";

export const Route = createFileRoute("/products/$id")({
  component: ProductDetail,
  loader: async ({ params }) => {
    const { data } = await supabase.from("products").select("*").eq("id", params.id).maybeSingle();
    return { product: data };
  },
  head: ({ params, loaderData }) => {
    const p: any = loaderData?.product;
    const url = abs(`/products/${params.id}`);
    if (!p) {
      return {
        meta: [{ title: "Plant not found — GreenAxis Exports" }, { name: "robots", content: "noindex" }],
        links: [{ rel: "canonical", href: url }],
      };
    }
    const title = `${p.name}${p.scientific_name ? ` (${p.scientific_name})` : ""} — Buy Wholesale | GreenAxis Exports`;
    const desc = (p.description || `Buy ${p.name}${p.scientific_name ? ` (${p.scientific_name})` : ""} in bulk from GreenAxis Exports, Kadiyam. ${p.category ? `Category: ${p.category}. ` : ""}${p.height_size ? `Size: ${p.height_size}. ` : ""}${p.moq ? `MOQ: ${p.moq}. ` : ""}Export-quality nursery plants shipped worldwide.`).slice(0, 300);
    const img = p.images?.[0];
    const productSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      alternateName: p.scientific_name || undefined,
      description: desc,
      image: p.images?.length ? p.images : undefined,
      sku: p.id,
      category: p.category,
      brand: { "@type": "Brand", name: p.brand || SITE_NAME },
      additionalProperty: [
        p.height_size && { "@type": "PropertyValue", name: "Height/Size", value: p.height_size },
        p.maintenance && { "@type": "PropertyValue", name: "Maintenance", value: p.maintenance },
        p.growing_pattern && { "@type": "PropertyValue", name: "Growing Pattern", value: p.growing_pattern },
        p.soil_specifications && { "@type": "PropertyValue", name: "Soil", value: p.soil_specifications },
        p.scientific_name && { "@type": "PropertyValue", name: "Scientific Name", value: p.scientific_name },
        p.moq && { "@type": "PropertyValue", name: "MOQ", value: p.moq },
      ].filter(Boolean),
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "INR",
        price: p.approx_price ?? "0",
        availability: (p.availability ?? "").toLowerCase().includes("out")
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
        seller: { "@type": "Organization", name: SITE_NAME },
      },
    };
    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Plants", item: abs("/products") },
        ...(p.category ? [{ "@type": "ListItem", position: 3, name: p.category, item: abs(`/products?category=${encodeURIComponent(p.category.split(",")[0].trim().toLowerCase().split(" ")[0])}`) }] : []),
        { "@type": "ListItem", position: p.category ? 4 : 3, name: p.name, item: url },
      ],
    };
    const faq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: `What is the minimum order quantity (MOQ) for ${p.name}?`, acceptedAnswer: { "@type": "Answer", text: p.moq || "Contact us via WhatsApp for current MOQ — we ship in bulk to builders, landscapers and exporters." } },
        { "@type": "Question", name: `How should I care for ${p.name}?`, acceptedAnswer: { "@type": "Answer", text: `${p.maintenance ? `Maintenance: ${p.maintenance}. ` : ""}${p.soil_specifications ? `Soil: ${p.soil_specifications}. ` : ""}${p.growing_pattern ? `Growth pattern: ${p.growing_pattern}.` : "Standard nursery care — moderate watering and well-drained soil."}` } },
        { "@type": "Question", name: `Do you ship ${p.name} internationally?`, acceptedAnswer: { "@type": "Answer", text: "Yes — GreenAxis Exports ships nursery plants worldwide from Kadiyam, India with phytosanitary documentation." } },
      ],
    };
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        ...(img ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(productSchema) },
        { type: "application/ld+json", children: JSON.stringify(breadcrumb) },
        { type: "application/ld+json", children: JSON.stringify(faq) },
      ],
    };
  },
});

function ProductDetail() {
  const { id } = Route.useParams();
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const { add } = useQuoteBag();

  const { data: p, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => (await supabase.from("products").select("*").eq("id", id).maybeSingle()).data,
  });

  if (isLoading) return <div className="pt-32 text-center">Loading...</div>;
  if (!p) return <div className="pt-32 text-center">Product not found. <Link to="/products" className="text-primary">Browse all</Link></div>;

  const images: string[] = p.images?.length ? p.images : [];
  const inquiry = `Hello GreenAxis Exports,\n\nI'd like the best price for:\n• Plant: ${p.name}${p.scientific_name ? ` (${p.scientific_name})` : ""}\n${p.category ? `• Category: ${p.category}\n` : ""}${p.height_size ? `• Height/Size: ${p.height_size}\n` : ""}${p.moq ? `• MOQ: ${p.moq}\n` : ""}• Quantity required: ${qty}\n\nPlease share your best quote, availability and delivery timeline. Thank you!`;



  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link to="/products" className="text-sm text-muted-foreground hover:text-primary">← Back to plants</Link>
        <div className="mt-6 grid gap-12 lg:grid-cols-2">
          <div>
            <button
              type="button"
              onClick={() => images.length && setLightbox(true)}
              className="group relative block w-full aspect-square rounded-3xl overflow-hidden bg-secondary cursor-zoom-in"
              aria-label="View full image"
            >
              {images[imgIdx] ? <img src={images[imgIdx]} alt={p.name} className="h-full w-full object-cover transition group-hover:scale-105" /> : <div className="h-full grid place-items-center"><Leaf className="h-20 w-20 opacity-20" /></div>}
              {images.length > 0 && (
                <span className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-black/60 backdrop-blur text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <ZoomIn className="h-5 w-5" />
                </span>
              )}
            </button>
            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setImgIdx(i)} className={`h-20 w-20 rounded-xl overflow-hidden flex-shrink-0 border-2 ${i === imgIdx ? "border-primary" : "border-transparent"}`}>
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] text-primary uppercase font-semibold">{p.category}</div>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">{p.name}</h1>
            {p.scientific_name && <p className="mt-2 text-base sm:text-lg italic text-muted-foreground">{p.scientific_name}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Starting From</div>
                <div className="text-2xl sm:text-3xl font-bold text-gradient-primary">{p.approx_price ? `₹${p.approx_price}` : "Price on request"}</div>
              </div>
              <a
                href={waLink(inquiry)}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white px-5 h-11 text-sm font-semibold shadow-soft"
              >
                <MessageCircle className="h-4 w-4" /> Get Best Price
              </a>
            </div>


            {p.description && <p className="mt-6 text-muted-foreground leading-relaxed">{p.description}</p>}

            <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
              {[
                ["Variety", p.variety],["Brand", p.brand],["Height / Size", p.height_size],
                ["Maintenance", p.maintenance],["Growing Pattern", p.growing_pattern],
                ["Soil", p.soil_specifications],["MOQ", p.moq],["Availability", p.availability],
              ].filter(([,v]) => v).map(([k, v]) => (
                <div key={k as string} className="bg-secondary rounded-lg p-3">
                  <dt className="text-xs text-muted-foreground">{k}</dt>
                  <dd className="font-medium mt-0.5">{v as string}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex items-center border rounded-full">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-11 w-11 hover:bg-secondary rounded-l-full">−</button>
                <input type="number" value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value)))} className="w-16 text-center bg-transparent border-0 outline-0" />
                <button onClick={() => setQty(qty + 1)} className="h-11 w-11 hover:bg-secondary rounded-r-full">+</button>
              </div>
              <Button onClick={() => { add({ id: p.id, name: p.name, scientific_name: p.scientific_name, category: p.category, quantity: qty } as any); toast.success("Added to quote"); }} className="flex-1 bg-gradient-primary text-primary-foreground rounded-full h-11">
                <Plus className="h-4 w-4 mr-2" /> Add to Quote
              </Button>
            </div>
            <div className="mt-3 flex gap-3">
              <a href={waLink(inquiry)} target="_blank" rel="noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white h-11 text-sm font-semibold">
                <MessageCircle className="h-4 w-4" /> Get Best Quote
              </a>
              <a href={waLink(`Please call me back regarding ${p.name}`)} target="_blank" rel="noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border h-11 text-sm font-semibold hover:bg-secondary">
                <Phone className="h-4 w-4" /> Request Call
              </a>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={lightbox} onOpenChange={setLightbox}>
        <DialogContent className="max-w-5xl w-[95vw] p-0 bg-black/95 border-0 [&>button]:hidden">
          <div className="relative">
            <button onClick={() => setLightbox(false)} className="absolute top-3 right-3 z-10 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[4/3] sm:aspect-video flex items-center justify-center">
              {images[imgIdx] && <img src={images[imgIdx]} alt={p.name} className="max-h-[80vh] max-w-full object-contain" />}
            </div>
            {images.length > 1 && (
              <>
                <button onClick={() => setImgIdx((imgIdx - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur" aria-label="Previous">
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button onClick={() => setImgIdx((imgIdx + 1) % images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur" aria-label="Next">
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
            <div className="bg-black/60 backdrop-blur px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase opacity-70">{p.category}</div>
                  <h2 className="text-xl sm:text-2xl font-bold mt-1">{p.name}</h2>
                  {p.scientific_name && <p className="text-sm italic opacity-70">{p.scientific_name}</p>}
                </div>
                <div className="text-right text-sm opacity-90">{imgIdx + 1} / {images.length}</div>
              </div>
              <dl className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  ["Height", p.height_size], ["MOQ", p.moq], ["Maintenance", p.maintenance],
                  ["Availability", p.availability], ["Soil", p.soil_specifications], ["Pattern", p.growing_pattern],
                  ["Variety", p.variety], ["Price", p.approx_price ? `₹${p.approx_price}` : "On request"],
                ].filter(([, v]) => v).map(([k, v]) => (
                  <div key={k as string} className="bg-white/5 rounded-lg p-2">
                    <dt className="opacity-60">{k}</dt>
                    <dd className="font-medium mt-0.5">{v as string}</dd>
                  </div>
                ))}
              </dl>
              {images.length > 1 && (
                <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                  {images.map((img, i) => (
                    <button key={i} onClick={() => setImgIdx(i)} className={`h-14 w-14 rounded-lg overflow-hidden flex-shrink-0 border-2 ${i === imgIdx ? "border-white" : "border-transparent opacity-60 hover:opacity-100"}`}>
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

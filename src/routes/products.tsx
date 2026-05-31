import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Leaf, Search, Plus, SlidersHorizontal, X, MessageCircle } from "lucide-react";
import { useQuoteBag } from "@/components/site/quote-bag-context";
import { toast } from "sonner";
import { ProductQuickView, type QuickViewProduct } from "@/components/site/product-quick-view";
import { waLink } from "@/lib/site-config";

import { abs } from "@/lib/seo";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
  validateSearch: (s: Record<string, unknown>) => ({ category: (s.category as string) || "" }),
  head: ({ search }: any) => {
    const cat = search?.category as string | undefined;
    const titleBase = cat
      ? `${cat.charAt(0).toUpperCase() + cat.slice(1)} Plants — Wholesale & Bulk Supply`
      : "Plants Catalog — Wholesale Nursery Plants from Kadiyam";
    const title = `${titleBase} | GreenAxis Exports`;
    const desc = cat
      ? `Buy ${cat} plants in bulk from GreenAxis Exports, Kadiyam. Export-quality nursery plants for builders, landscapers, resorts and international projects.`
      : "Browse our premium catalog of ornamental, fruit, palm, indoor and avenue plants — bulk supply and export from Kadiyam, India's largest nursery hub.";
    const url = cat ? abs(`/products?category=${encodeURIComponent(cat)}`) : abs("/products");
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
});

function ProductsPage() {
  const search = Route.useSearch();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(search.category || "all");
  const [filterOpen, setFilterOpen] = useState(false);
  const [quickView, setQuickView] = useState<QuickViewProduct | null>(null);
  const { add } = useQuoteBag();

  const { data: products } = useQuery({
    queryKey: ["products"],
    queryFn: async () => (await supabase.from("products").select("*").order("created_at", { ascending: false })).data ?? [],
  });
  const { data: cats } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await supabase.from("categories").select("*").order("display_order")).data ?? [],
  });

  const filtered = useMemo(() => {
    return (products ?? []).filter((p: any) => {
      const matchesQ = !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.scientific_name?.toLowerCase().includes(q.toLowerCase());
      const matchesC = cat === "all" || p.category?.toLowerCase().includes(cat.toLowerCase());
      return matchesQ && matchesC;
    });
  }, [products, q, cat]);

  const activeCatName = cat === "all" ? null : cats?.find((c: any) => c.name.toLowerCase().split(" ")[0] === cat)?.name ?? cat;

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Catalog</span>
          <h1 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-bold">Our Plants</h1>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-primary font-semibold">Bulk Supply · Export Quality</span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto px-2 text-sm sm:text-base leading-relaxed">
            A curated selection of ornamental, fruit, palm, indoor and avenue plants — nursery-grown in the lush soils of Kadiyam and shipped worldwide with care, traceability and consistency.
          </p>
        </div>


        <div className="mx-auto max-w-3xl">
          <div className="flex gap-2 sm:gap-3 items-center bg-card border border-border/60 rounded-full p-1.5 sm:p-2 shadow-soft focus-within:ring-2 focus-within:ring-primary/30 transition">
            <Search className="ml-2 sm:ml-3 h-4 sm:h-5 w-4 sm:w-5 text-muted-foreground flex-shrink-0" />
            <Input
              placeholder="Search plants..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0 h-10 sm:h-11 px-0 text-sm sm:text-base placeholder:text-muted-foreground/70 min-w-0"
            />
            {q && (
              <button onClick={() => setQ("")} className="h-8 w-8 rounded-full hover:bg-secondary flex items-center justify-center text-muted-foreground flex-shrink-0" aria-label="Clear">
                <X className="h-4 w-4" />
              </button>
            )}
            <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
              <SheetTrigger asChild>
                <Button className="rounded-full h-10 sm:h-11 px-3 sm:px-5 bg-gradient-primary text-primary-foreground hover:opacity-90 gap-2 relative flex-shrink-0">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span className="hidden sm:inline">Filter</span>
                  {cat !== "all" && <span className="h-2 w-2 rounded-full bg-white absolute top-2 right-2" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-md">
                <SheetHeader>
                  <SheetTitle className="text-2xl font-display">Filter Plants</SheetTitle>
                </SheetHeader>
                <div className="mt-8">
                  <h3 className="text-xs tracking-[0.2em] uppercase font-semibold text-muted-foreground mb-4">Select Category</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => { setCat("all"); setFilterOpen(false); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition flex items-center justify-between ${cat === "all" ? "bg-gradient-primary text-primary-foreground" : "bg-secondary hover:bg-accent"}`}
                    >
                      <span>All Plants</span>
                      {cat === "all" && <span>✓</span>}
                    </button>
                    {cats?.map((c: any) => {
                      const key = c.name.toLowerCase().split(" ")[0];
                      const active = cat === key;
                      return (
                        <button
                          key={c.slug}
                          onClick={() => { setCat(key); setFilterOpen(false); }}
                          className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition flex items-center justify-between ${active ? "bg-gradient-primary text-primary-foreground" : "bg-secondary hover:bg-accent"}`}
                        >
                          <span>{c.name}</span>
                          {active && <span>✓</span>}
                        </button>
                      );
                    })}
                  </div>
                  {cat !== "all" && (
                    <button onClick={() => { setCat("all"); setFilterOpen(false); }} className="mt-6 text-sm text-primary font-medium hover:underline">
                      Clear filter
                    </button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
          {activeCatName && (
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground flex-wrap px-2">
              <span>Filtered by:</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                {activeCatName}
                <button onClick={() => setCat("all")} aria-label="Remove filter"><X className="h-3 w-3" /></button>
              </span>
            </div>
          )}
        </div>

        <div className="mt-10" />

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">
            <Leaf className="h-12 w-12 mx-auto opacity-30 mb-4" />
            <p>No products match your search.</p>
          </div>
        ) : (
          <div className="grid gap-3 sm:gap-6 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p: any) => {
              const wa = waLink(
                `Hello GreenAxis,\n\nI'd like the best price for ${p.name}${p.scientific_name ? ` (${p.scientific_name})` : ""}.\n${p.category ? `Category: ${p.category}\n` : ""}Please share your quote, MOQ and availability. Thank you!`,
              );
              return (
                <div key={p.id} className="group bg-card rounded-2xl overflow-hidden border hover-lift flex flex-col">
                  <button
                    type="button"
                    onClick={() => setQuickView(p as QuickViewProduct)}
                    className="block aspect-[4/3] bg-secondary overflow-hidden text-left"
                    aria-label={`View ${p.name}`}
                  >
                    {p.images?.[0] ? (
                      <img src={p.images[0]} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                    ) : (
                      <div className="h-full grid place-items-center"><Leaf className="h-12 w-12 opacity-20" /></div>
                    )}
                  </button>
                  <div className="p-4 sm:p-5 flex-1 flex flex-col">
                    <div className="text-[10px] sm:text-xs tracking-wider text-primary uppercase font-semibold truncate">{p.category}</div>
                    <button onClick={() => setQuickView(p as QuickViewProduct)} className="text-left">
                      <h3 className="font-semibold mt-1 hover:text-primary transition text-sm sm:text-base">{p.name}</h3>
                    </button>
                    {p.scientific_name && <p className="text-xs italic text-muted-foreground truncate">{p.scientific_name}</p>}
                    <div className="mt-3 sm:mt-4">
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Starting From</div>
                      <div className="text-base sm:text-lg font-bold text-foreground">{p.approx_price ? `₹${p.approx_price}` : "On request"}</div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <a
                        href={wa}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white h-9 text-xs font-semibold px-2"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> Get Best Price
                      </a>
                      <button
                        onClick={() => { add({ id: p.id, name: p.name, scientific_name: p.scientific_name, category: p.category }); toast.success("Added to quote"); }}
                        className="h-9 w-9 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center hover:scale-110 transition flex-shrink-0"
                        aria-label="Add to quote"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ProductQuickView product={quickView} open={!!quickView} onOpenChange={(v) => !v && setQuickView(null)} />
    </div>
  );
}

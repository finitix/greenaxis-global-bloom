import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Leaf, Search, Plus, SlidersHorizontal, X } from "lucide-react";
import { useQuoteBag } from "@/components/site/quote-bag-context";
import { toast } from "sonner";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
  validateSearch: (s: Record<string, unknown>) => ({ category: (s.category as string) || "" }),
  head: () => ({ meta: [{ title: "Plants — GreenAxis Exports" }, { name: "description", content: "Browse our premium catalog of ornamental, fruit, palm, indoor and avenue plants." }] }),
});

function ProductsPage() {
  const search = Route.useSearch();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(search.category || "all");
  const [filterOpen, setFilterOpen] = useState(false);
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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Catalog</span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-bold">Our Plants</h1>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">5,000+ varieties available for bulk supply & export.</p>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="flex gap-3 items-center bg-card border border-border/60 rounded-full p-2 shadow-soft focus-within:ring-2 focus-within:ring-primary/30 transition">
            <Search className="ml-3 h-5 w-5 text-muted-foreground flex-shrink-0" />
            <Input
              placeholder="Search by name, scientific name, variety..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0 h-11 px-0 text-base placeholder:text-muted-foreground/70"
            />
            {q && (
              <button onClick={() => setQ("")} className="h-8 w-8 rounded-full hover:bg-secondary flex items-center justify-center text-muted-foreground" aria-label="Clear">
                <X className="h-4 w-4" />
              </button>
            )}
            <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
              <SheetTrigger asChild>
                <Button className="rounded-full h-11 px-5 bg-gradient-primary text-primary-foreground hover:opacity-90 gap-2 relative">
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
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <span>Filtered by:</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                {activeCatName}
                <button onClick={() => setCat("all")} aria-label="Remove filter"><X className="h-3 w-3" /></button>
              </span>
            </div>
          )}
        </div>

        <div className="mt-10">
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">
            <Leaf className="h-12 w-12 mx-auto opacity-30 mb-4" />
            <p>No products yet. Admin can add products from the dashboard.</p>
            <Link to="/master-list" className="text-primary font-medium mt-4 inline-block">View full master list →</Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p: any) => (
              <div key={p.id} className="group bg-card rounded-2xl overflow-hidden border hover-lift">
                <Link to="/products/$id" params={{ id: p.id }} className="block aspect-[4/3] bg-secondary overflow-hidden">
                  {p.images?.[0] ? <img src={p.images[0]} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-700" /> : <div className="h-full grid place-items-center"><Leaf className="h-12 w-12 opacity-20" /></div>}
                </Link>
                <div className="p-5">
                  <div className="text-xs tracking-wider text-primary uppercase">{p.category}</div>
                  <Link to="/products/$id" params={{ id: p.id }}>
                    <h3 className="font-semibold mt-1 hover:text-primary transition">{p.name}</h3>
                  </Link>
                  {p.scientific_name && <p className="text-xs italic text-muted-foreground">{p.scientific_name}</p>}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm font-semibold">{p.approx_price ? `₹${p.approx_price}` : "On request"}</div>
                    <button onClick={() => { add({ id: p.id, name: p.name, scientific_name: p.scientific_name, category: p.category }); toast.success("Added to quote"); }} className="h-9 w-9 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center hover:scale-110 transition">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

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

        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search plants..." value={q} onChange={(e) => setQ(e.target.value)} className="pl-11 h-12 rounded-full" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button onClick={() => setCat("all")} className={`px-5 h-12 rounded-full text-sm font-medium whitespace-nowrap transition ${cat === "all" ? "bg-gradient-primary text-primary-foreground" : "bg-secondary hover:bg-accent"}`}>All</button>
            {cats?.map((c: any) => (
              <button key={c.slug} onClick={() => setCat(c.name.toLowerCase().split(" ")[0])} className={`px-5 h-12 rounded-full text-sm font-medium whitespace-nowrap transition ${cat === c.name.toLowerCase().split(" ")[0] ? "bg-gradient-primary text-primary-foreground" : "bg-secondary hover:bg-accent"}`}>
                {c.name}
              </button>
            ))}
          </div>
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

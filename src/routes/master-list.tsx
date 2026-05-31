import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { useQuoteBag } from "@/components/site/quote-bag-context";
import { toast } from "sonner";

export const Route = createFileRoute("/master-list")({
  component: MasterListPage,
  head: () => ({
    meta: [
      { title: "Plant Master List — 1000+ Varieties | GreenAxis Exports" },
      { name: "description", content: "Complete master list of nursery plants available for bulk supply from Kadiyam — ornamental, fruit, palm, indoor, flowering and avenue varieties with scientific names." },
      { property: "og:title", content: "Plant Master List — GreenAxis Exports" },
      { property: "og:description", content: "Complete master list of nursery plants available for bulk supply from Kadiyam." },
      { property: "og:url", content: "https://greenaxis-exports-forge.lovable.app/master-list" },
    ],
    links: [{ rel: "canonical", href: "https://greenaxis-exports-forge.lovable.app/master-list" }],
  }),
});

function MasterListPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [page, setPage] = useState(1);
  const PER = 25;
  const { add } = useQuoteBag();

  const { data } = useQuery({
    queryKey: ["master-plants"],
    queryFn: async () => (await supabase.from("master_plants").select("*").order("name").limit(1000)).data ?? [],
  });

  const categories = useMemo(() => {
    const set = new Set<string>();
    (data ?? []).forEach((p: any) => p.category && set.add(p.category));
    return Array.from(set).sort();
  }, [data]);

  const filtered = useMemo(() => {
    return (data ?? []).filter((p: any) =>
      (!q || p.name.toLowerCase().includes(q.toLowerCase()) || p.scientific_name?.toLowerCase().includes(q.toLowerCase())) &&
      (cat === "all" || p.category === cat)
    );
  }, [data, q, cat]);

  const paged = filtered.slice((page - 1) * PER, page * PER);
  const totalPages = Math.ceil(filtered.length / PER) || 1;

  function downloadCSV(rows: any[], name: string) {
    const headers = ["Name", "Scientific Name", "Category", "MOQ", "Availability"];
    const csv = [headers.join(","), ...rows.map((r) => [r.name, r.scientific_name, r.category, r.moq, r.availability].map((v) => `"${(v ?? "").toString().replace(/"/g, '""')}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${name}.csv`;
    a.click();
  }

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center mb-10">
          <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Reference</span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-bold">Plant Master List</h1>
          <p className="mt-4 text-muted-foreground">A comprehensive catalog of premium varieties available for bulk supply and export.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by name..." value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} className="pl-11 h-11 rounded-full" />
          </div>
          <select value={cat} onChange={(e) => { setCat(e.target.value); setPage(1); }} className="h-11 px-5 rounded-full border bg-card text-sm">
            <option value="all">All categories</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <Button onClick={() => downloadCSV(filtered, "greenaxis-filtered")} variant="outline" className="rounded-full h-11"><Download className="h-4 w-4 mr-2" />Filtered</Button>
          <Button onClick={() => downloadCSV(data ?? [], "greenaxis-master")} className="rounded-full h-11 bg-gradient-primary text-primary-foreground"><Download className="h-4 w-4 mr-2" />Full List</Button>
        </div>

        <div className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-secondary sticky top-0">
              <tr className="text-left">
                <th className="px-4 py-3 font-semibold">Plant Name</th>
                <th className="px-4 py-3 font-semibold hidden md:table-cell">Scientific Name</th>
                <th className="px-4 py-3 font-semibold hidden sm:table-cell">Category</th>
                <th className="px-4 py-3 font-semibold hidden lg:table-cell">MOQ</th>
                <th className="px-4 py-3 font-semibold hidden lg:table-cell">Availability</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {paged.map((r: any) => (
                <tr key={r.id} className="border-t hover:bg-secondary/50">
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3 italic text-muted-foreground hidden md:table-cell">{r.scientific_name}</td>
                  <td className="px-4 py-3 hidden sm:table-cell"><span className="inline-block text-xs bg-accent text-accent-foreground rounded-full px-3 py-1">{r.category}</span></td>
                  <td className="px-4 py-3 hidden lg:table-cell">{r.moq}</td>
                  <td className="px-4 py-3 hidden lg:table-cell"><span className="text-xs text-primary font-medium">● {r.availability}</span></td>
                  <td className="px-4 py-3">
                    <button onClick={() => { add({ id: `m-${r.id}`, name: r.name, scientific_name: r.scientific_name, category: r.category }); toast.success("Added"); }} className="h-8 w-8 rounded-full bg-gradient-primary text-primary-foreground inline-flex items-center justify-center"><Plus className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-center justify-between flex-wrap gap-4">
          <p className="text-sm text-muted-foreground">Page {page} of {totalPages} ({filtered.length} results)</p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>Previous</Button>
            <Button variant="outline" onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

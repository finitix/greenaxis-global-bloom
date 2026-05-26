import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/master-list")({ component: AdminMaster });

function AdminMaster() {
  const qc = useQueryClient();
  const [n, setN] = useState({ name: "", scientific_name: "", category: "", moq: "" });
  const { data } = useQuery({
    queryKey: ["admin-master"],
    queryFn: async () => (await supabase.from("master_plants").select("*").order("name").limit(1000)).data ?? [],
  });

  async function add() {
    if (!n.name) return;
    const { error } = await supabase.from("master_plants").insert(n);
    if (error) toast.error(error.message);
    else { toast.success("Added"); setN({ name: "", scientific_name: "", category: "", moq: "" }); qc.invalidateQueries({ queryKey: ["admin-master"] }); }
  }
  async function remove(id: string) {
    if (!confirm("Delete?")) return;
    await supabase.from("master_plants").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-master"] });
  }

  function exportCSV() {
    const rows = data ?? [];
    const csv = ["Name,Scientific,Category,MOQ,Availability", ...rows.map((r: any) => `"${r.name}","${r.scientific_name ?? ""}","${r.category ?? ""}","${r.moq ?? ""}","${r.availability ?? ""}"`)].join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "master-plants.csv"; a.click();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Master Plant List</h1>
          <p className="text-muted-foreground mt-1">{data?.length ?? 0} plants in catalog.</p>
        </div>
        <Button onClick={exportCSV} variant="outline"><Download className="h-4 w-4 mr-2" />Export CSV</Button>
      </div>

      <div className="bg-card border rounded-2xl p-4 grid grid-cols-1 md:grid-cols-5 gap-2 mb-4">
        <Input placeholder="Plant name *" value={n.name} onChange={(e) => setN({ ...n, name: e.target.value })} />
        <Input placeholder="Scientific name" value={n.scientific_name} onChange={(e) => setN({ ...n, scientific_name: e.target.value })} />
        <Input placeholder="Category" value={n.category} onChange={(e) => setN({ ...n, category: e.target.value })} />
        <Input placeholder="MOQ" value={n.moq} onChange={(e) => setN({ ...n, moq: e.target.value })} />
        <Button onClick={add} className="bg-gradient-primary text-primary-foreground"><Plus className="h-4 w-4 mr-2" />Add</Button>
      </div>

      <div className="rounded-2xl border bg-card overflow-x-auto max-h-[60vh] overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary sticky top-0"><tr className="text-left"><th className="p-3">Name</th><th className="p-3">Scientific</th><th className="p-3">Category</th><th className="p-3">MOQ</th><th className="p-3"></th></tr></thead>
          <tbody>
            {data?.map((r: any) => (
              <tr key={r.id} className="border-t">
                <td className="p-3 font-medium">{r.name}</td>
                <td className="p-3 italic text-muted-foreground">{r.scientific_name}</td>
                <td className="p-3">{r.category}</td>
                <td className="p-3">{r.moq}</td>
                <td className="p-3 text-right"><button onClick={() => remove(r.id)} className="text-destructive p-2 hover:bg-secondary rounded"><Trash2 className="h-4 w-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

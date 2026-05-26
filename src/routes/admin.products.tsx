import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, Edit, Upload, Star, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products")({ component: AdminProducts });

type FormState = {
  id?: string; name: string; scientific_name: string; categories: string[];
  variety: string; brand: string; description: string; soil_specifications: string;
  height_size: string; maintenance: string; growing_pattern: string;
  moq: string; availability: string; approx_price: string; images: string[]; featured: boolean;
};
const blank: FormState = { name: "", scientific_name: "", categories: [], variety: "", brand: "", description: "", soil_specifications: "", height_size: "", maintenance: "", growing_pattern: "", moq: "", availability: "In Stock", approx_price: "", images: [], featured: false };

function AdminProducts() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(blank);
  const [uploading, setUploading] = useState(false);

  const { data } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => (await supabase.from("products").select("*").order("created_at", { ascending: false })).data ?? [],
  });
  const { data: cats } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await supabase.from("categories").select("*").order("display_order")).data ?? [],
  });

  async function uploadImages(files: FileList) {
    setUploading(true);
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${file.name.replace(/\s+/g, "-")}`;
      const { error } = await supabase.storage.from("product-images").upload(path, file);
      if (error) { toast.error(`${file.name}: ${error.message}`); continue; }
      const { data: { publicUrl } } = supabase.storage.from("product-images").getPublicUrl(path);
      urls.push(publicUrl);
    }
    setUploading(false);
    setForm((f) => ({ ...f, images: [...f.images, ...urls] }));
    if (urls.length) toast.success(`${urls.length} image(s) uploaded`);
  }

  function toggleCategory(name: string) {
    setForm((f) => f.categories.includes(name)
      ? { ...f, categories: f.categories.filter((c) => c !== name) }
      : { ...f, categories: [...f.categories, name] });
  }

  async function save() {
    if (!form.name || !form.categories.length) { toast.error("Name and at least one category required"); return; }
    const { categories, ...rest } = form;
    const payload: any = { ...rest, category: categories.join(", "), approx_price: form.approx_price ? Number(form.approx_price) : null };
    delete payload.id;
    const res = form.id
      ? await supabase.from("products").update(payload).eq("id", form.id)
      : await supabase.from("products").insert(payload);
    if (res.error) { toast.error(res.error.message); return; }
    toast.success("Saved");
    qc.invalidateQueries({ queryKey: ["admin-products"] });
    qc.invalidateQueries({ queryKey: ["products"] });
    setOpen(false); setForm(blank);
  }

  async function remove(id: string) {
    if (!confirm("Delete this product and all its images?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["admin-products"] }); }
  }

  function edit(p: any) {
    const categories = (p.category ?? "").split(",").map((s: string) => s.trim()).filter(Boolean);
    setForm({ ...blank, ...p, categories, approx_price: p.approx_price?.toString() ?? "", images: p.images ?? [] });
    setOpen(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground mt-1">Manage your plant catalog.</p>
        </div>
        <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setForm(blank); }}>
          <DialogTrigger asChild><Button className="bg-gradient-primary text-primary-foreground"><Plus className="h-4 w-4 mr-2" />Add Product</Button></DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{form.id ? "Edit" : "Add"} Product</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Name *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                <div><Label>Scientific name</Label><Input value={form.scientific_name} onChange={(e) => setForm({ ...form, scientific_name: e.target.value })} /></div>
                <div><Label>Approx Price (₹)</Label><Input type="number" value={form.approx_price} onChange={(e) => setForm({ ...form, approx_price: e.target.value })} /></div>
                <div><Label>MOQ</Label><Input value={form.moq} onChange={(e) => setForm({ ...form, moq: e.target.value })} /></div>
                <div><Label>Variety</Label><Input value={form.variety} onChange={(e) => setForm({ ...form, variety: e.target.value })} /></div>
                <div><Label>Brand</Label><Input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} /></div>
                <div><Label>Height / Size</Label><Input value={form.height_size} onChange={(e) => setForm({ ...form, height_size: e.target.value })} /></div>
                <div><Label>Availability</Label><Input value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} /></div>
                <div><Label>Maintenance</Label><Input value={form.maintenance} onChange={(e) => setForm({ ...form, maintenance: e.target.value })} /></div>
                <div><Label>Growing pattern</Label><Input value={form.growing_pattern} onChange={(e) => setForm({ ...form, growing_pattern: e.target.value })} /></div>
              </div>

              <div>
                <Label>Categories * (select one or more)</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {cats?.map((c: any) => {
                    const active = form.categories.includes(c.name);
                    return (
                      <button key={c.id} type="button" onClick={() => toggleCategory(c.name)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${active ? "bg-gradient-primary text-primary-foreground border-transparent" : "bg-background hover:bg-secondary border-border"}`}>
                        {active && "✓ "}{c.name}
                      </button>
                    );
                  })}
                </div>
                {form.categories.length > 0 && <p className="text-xs text-muted-foreground mt-2">Selected: {form.categories.join(", ")}</p>}
              </div>

              <div><Label>Soil specifications</Label><Input value={form.soil_specifications} onChange={(e) => setForm({ ...form, soil_specifications: e.target.value })} /></div>
              <div><Label>Description</Label><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
              <div>
                <Label>Images (select multiple at once)</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {form.images.map((u, i) => (
                    <div key={i} className="relative h-20 w-20 rounded-lg overflow-hidden border group">
                      <img src={u} className="h-full w-full object-cover" />
                      <button type="button" onClick={() => setForm({ ...form, images: form.images.filter((_, j) => j !== i) })} className="absolute top-1 right-1 h-5 w-5 rounded-full bg-destructive text-white text-xs flex items-center justify-center"><X className="h-3 w-3" /></button>
                    </div>
                  ))}
                  <label className="h-20 w-20 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center cursor-pointer hover:bg-secondary text-center">
                    <Upload className="h-5 w-5 opacity-50" />
                    <span className="text-[10px] text-muted-foreground mt-1">Add multiple</span>
                    <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && uploadImages(e.target.files)} />
                  </label>
                </div>
                {uploading && <p className="text-xs text-muted-foreground mt-1">Uploading...</p>}
              </div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured on homepage</label>
              <Button onClick={save} className="w-full bg-gradient-primary text-primary-foreground">{form.id ? "Update" : "Create"} Product</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-2xl border bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary"><tr className="text-left"><th className="p-3">Image</th><th className="p-3">Name</th><th className="p-3">Categories</th><th className="p-3">Price</th><th className="p-3">Featured</th><th className="p-3"></th></tr></thead>
          <tbody>
            {data?.map((p: any) => (
              <tr key={p.id} className="border-t">
                <td className="p-3">{p.images?.[0] ? <img src={p.images[0]} className="h-12 w-12 rounded-lg object-cover" /> : <div className="h-12 w-12 bg-secondary rounded-lg" />}</td>
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3 text-muted-foreground text-xs">{p.category}</td>
                <td className="p-3">{p.approx_price ? `₹${p.approx_price}` : "—"}</td>
                <td className="p-3">{p.featured && <Star className="h-4 w-4 text-primary fill-primary" />}</td>
                <td className="p-3 text-right">
                  <button onClick={() => edit(p)} className="p-2 hover:bg-secondary rounded"><Edit className="h-4 w-4" /></button>
                  <button onClick={() => remove(p.id)} className="p-2 hover:bg-secondary rounded text-destructive"><Trash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
            {!data?.length && <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No products yet. Add your first product above.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

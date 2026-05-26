import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, MessageCircle } from "lucide-react";
import { useQuoteBag } from "./quote-bag-context";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { waLink } from "@/lib/site-config";

export function QuoteBagDrawer() {
  const { items, isOpen, setOpen, remove, update, clear } = useQuoteBag();
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    if (!form.name || !form.phone) { toast.error("Please enter your name and phone"); return; }
    if (items.length === 0) { toast.error("Add at least one plant"); return; }
    setSubmitting(true);
    const { error } = await supabase.from("quote_requests").insert({
      name: form.name, phone: form.phone, email: form.email || null,
      message: form.message || null,
      items: items as any,
    });
    setSubmitting(false);
    if (error) { toast.error(error.message); return; }
    const msg = `*New Quote Request*%0A%0AName: ${form.name}%0APhone: ${form.phone}%0A%0A*Plants:*%0A${items.map(i => `• ${i.name} — Qty ${i.quantity}`).join("%0A")}%0A%0A${form.message || ""}`;
    window.open(waLink(decodeURIComponent(msg)), "_blank");
    toast.success("Quote request sent!");
    clear();
    setForm({ name: "", phone: "", email: "", message: "" });
    setOpen(false);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader><SheetTitle>Your Quote Bag</SheetTitle></SheetHeader>
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {items.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-12">Your quote bag is empty.<br />Add plants to request a bulk quote.</p>
          ) : items.map((i) => (
            <div key={i.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{i.name}</div>
                {i.scientific_name && <div className="text-xs italic text-muted-foreground truncate">{i.scientific_name}</div>}
              </div>
              <Input type="number" min={1} value={i.quantity} onChange={(e) => update(i.id, Number(e.target.value))} className="w-20 h-9" />
              <button onClick={() => remove(i.id)} className="text-destructive hover:opacity-70"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="border-t pt-4 space-y-3">
            <Input placeholder="Your name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="Phone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <Input placeholder="Email (optional)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Textarea placeholder="Project details (optional)" rows={2} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <Button onClick={submit} disabled={submitting} className="w-full bg-gradient-primary text-primary-foreground">
              <MessageCircle className="h-4 w-4 mr-2" />Send via WhatsApp
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

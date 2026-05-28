import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/queries")({ component: AdminQueries });

function AdminQueries() {
  const qc = useQueryClient();
  const { data: quotes } = useQuery({
    queryKey: ["admin-quotes"],
    queryFn: async () => (await supabase.from("quote_requests").select("*").order("created_at", { ascending: false })).data ?? [],
  });
  const { data: contacts } = useQuery({
    queryKey: ["admin-contacts"],
    queryFn: async () => (await supabase.from("contact_messages").select("*").order("created_at", { ascending: false })).data ?? [],
  });

  async function remove(table: "quote_requests" | "contact_messages", id: string, key: string) {
    if (!confirm("Delete this message permanently? This cannot be undone.")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: [key] });
  }

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">Customer Queries</h1>
      <Tabs defaultValue="quotes">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="quotes" className="flex-1 sm:flex-none">Quotes ({quotes?.length ?? 0})</TabsTrigger>
          <TabsTrigger value="contacts" className="flex-1 sm:flex-none">Contacts ({contacts?.length ?? 0})</TabsTrigger>
        </TabsList>
        <TabsContent value="quotes" className="space-y-3 mt-4">
          {quotes?.map((q: any) => (
            <div key={q.id} className="p-4 sm:p-5 bg-card border rounded-xl">
              <div className="flex justify-between flex-wrap gap-2">
                <div className="min-w-0">
                  <div className="font-semibold">{q.name}</div>
                  <div className="text-sm text-muted-foreground break-words">{q.phone}{q.email && ` • ${q.email}`}</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-xs text-muted-foreground whitespace-nowrap">{new Date(q.created_at).toLocaleString()}</div>
                  <button
                    onClick={() => remove("quote_requests", q.id, "admin-quotes")}
                    className="h-8 w-8 rounded-full hover:bg-destructive/10 text-destructive flex items-center justify-center flex-shrink-0"
                    aria-label="Delete quote"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {q.message && <p className="mt-3 text-sm whitespace-pre-wrap">{q.message}</p>}
              {q.items?.length > 0 && (
                <ul className="mt-3 text-sm space-y-1">
                  {q.items.map((i: any) => <li key={i.id}>• {i.name} — Qty {i.quantity}</li>)}
                </ul>
              )}
            </div>
          ))}
          {!quotes?.length && <p className="text-center text-muted-foreground py-12">No quote requests yet.</p>}
        </TabsContent>
        <TabsContent value="contacts" className="space-y-3 mt-4">
          {contacts?.map((c: any) => (
            <div key={c.id} className="p-4 sm:p-5 bg-card border rounded-xl">
              <div className="flex justify-between flex-wrap gap-2">
                <div className="min-w-0">
                  <div className="font-semibold">{c.name}</div>
                  <div className="text-sm text-muted-foreground break-words">{c.email}{c.phone && ` • ${c.phone}`}</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-xs text-muted-foreground whitespace-nowrap">{new Date(c.created_at).toLocaleString()}</div>
                  <button
                    onClick={() => remove("contact_messages", c.id, "admin-contacts")}
                    className="h-8 w-8 rounded-full hover:bg-destructive/10 text-destructive flex items-center justify-center flex-shrink-0"
                    aria-label="Delete message"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {c.subject && <div className="mt-2 text-sm font-medium">{c.subject}</div>}
              <p className="mt-2 text-sm whitespace-pre-wrap">{c.message}</p>
            </div>
          ))}
          {!contacts?.length && <p className="text-center text-muted-foreground py-12">No contact messages yet.</p>}
        </TabsContent>
      </Tabs>
    </div>
  );
}

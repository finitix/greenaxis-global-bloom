import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/admin/queries")({ component: AdminQueries });

function AdminQueries() {
  const { data: quotes } = useQuery({
    queryKey: ["admin-quotes"],
    queryFn: async () => (await supabase.from("quote_requests").select("*").order("created_at", { ascending: false })).data ?? [],
  });
  const { data: contacts } = useQuery({
    queryKey: ["admin-contacts"],
    queryFn: async () => (await supabase.from("contact_messages").select("*").order("created_at", { ascending: false })).data ?? [],
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Customer Queries</h1>
      <Tabs defaultValue="quotes">
        <TabsList><TabsTrigger value="quotes">Quote Requests ({quotes?.length ?? 0})</TabsTrigger><TabsTrigger value="contacts">Contact Messages ({contacts?.length ?? 0})</TabsTrigger></TabsList>
        <TabsContent value="quotes" className="space-y-3 mt-4">
          {quotes?.map((q: any) => (
            <div key={q.id} className="p-5 bg-card border rounded-xl">
              <div className="flex justify-between flex-wrap gap-2">
                <div><div className="font-semibold">{q.name}</div><div className="text-sm text-muted-foreground">{q.phone} {q.email && `• ${q.email}`}</div></div>
                <div className="text-xs text-muted-foreground">{new Date(q.created_at).toLocaleString()}</div>
              </div>
              {q.message && <p className="mt-3 text-sm">{q.message}</p>}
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
            <div key={c.id} className="p-5 bg-card border rounded-xl">
              <div className="flex justify-between flex-wrap gap-2">
                <div><div className="font-semibold">{c.name}</div><div className="text-sm text-muted-foreground">{c.email} {c.phone && `• ${c.phone}`}</div></div>
                <div className="text-xs text-muted-foreground">{new Date(c.created_at).toLocaleString()}</div>
              </div>
              {c.subject && <div className="mt-2 text-sm font-medium">{c.subject}</div>}
              <p className="mt-2 text-sm">{c.message}</p>
            </div>
          ))}
          {!contacts?.length && <p className="text-center text-muted-foreground py-12">No contact messages yet.</p>}
        </TabsContent>
      </Tabs>
    </div>
  );
}

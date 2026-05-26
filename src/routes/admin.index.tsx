import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Package, List, MessageSquare, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [p, m, q, c] = await Promise.all([
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("master_plants").select("id", { count: "exact", head: true }),
        supabase.from("quote_requests").select("id", { count: "exact", head: true }),
        supabase.from("contact_messages").select("id", { count: "exact", head: true }),
      ]);
      return { products: p.count ?? 0, master: m.count ?? 0, quotes: q.count ?? 0, contacts: c.count ?? 0 };
    },
  });

  const cards = [
    { l: "Products", n: stats?.products ?? 0, i: Package },
    { l: "Master Plants", n: stats?.master ?? 0, i: List },
    { l: "Quote Requests", n: stats?.quotes ?? 0, i: ShoppingBag },
    { l: "Contact Messages", n: stats?.contacts ?? 0, i: MessageSquare },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground mt-1">Welcome back to GreenAxis admin.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.l} className="p-6 rounded-2xl border bg-card">
            <c.i className="h-6 w-6 text-primary" />
            <div className="mt-4 text-3xl font-bold">{c.n}</div>
            <div className="text-sm text-muted-foreground mt-1">{c.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

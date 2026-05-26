import { createFileRoute, Outlet, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LayoutDashboard, Package, List, MessageSquare, LogOut, Leaf } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
  head: () => ({ meta: [{ title: "Admin — GreenAxis" }] }),
});

function AdminLayout() {
  const [loading, setLoading] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function check() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setAuthed(false); setLoading(false); return; }
    setAuthed(true);
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
    setIsAdmin(!!roles?.some((r) => r.role === "admin"));
    setLoading(false);
  }
  useEffect(() => { check(); }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    let { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error && error.message.toLowerCase().includes("invalid")) {
      // first-time bootstrap: sign up the admin
      const { error: e2 } = await supabase.auth.signUp({ email, password });
      if (e2) { toast.error(e2.message); setLoading(false); return; }
      const { error: e3 } = await supabase.auth.signInWithPassword({ email, password });
      if (e3) { toast.error(e3.message); setLoading(false); return; }
    } else if (error) { toast.error(error.message); setLoading(false); return; }
    await check();
    router.invalidate();
  }

  async function logout() {
    await supabase.auth.signOut();
    setAuthed(false); setIsAdmin(false);
  }

  if (loading) return <div className="pt-32 text-center">Loading...</div>;

  if (!authed || !isAdmin) {
    return (
      <div className="min-h-screen pt-28 pb-16 px-5 grid place-items-center">
        <form onSubmit={login} className="w-full max-w-md bg-card border rounded-3xl p-10 shadow-elegant">
          <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
            <Leaf className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="text-sm text-muted-foreground mt-1">GreenAxis Exports control panel</p>
          <div className="mt-6 space-y-3">
            <div><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            <div><Label>Password</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
          </div>
          <Button type="submit" disabled={loading} className="mt-6 w-full bg-gradient-primary text-primary-foreground h-11 rounded-full">
            {loading ? "..." : "Sign In"}
          </Button>
          {authed && !isAdmin && <p className="mt-4 text-sm text-destructive">Signed in, but not an admin. <button type="button" onClick={logout} className="underline">Sign out</button></p>}
        </form>
      </div>
    );
  }

  const NAV = [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/products", label: "Products", icon: Package },
    { to: "/admin/master-list", label: "Master List", icon: List },
    { to: "/admin/queries", label: "Queries", icon: MessageSquare },
  ];

  return (
    <div className="pt-20 min-h-screen flex">
      <aside className="hidden md:block w-64 bg-foreground text-background sticky top-20 h-[calc(100vh-5rem)] p-6">
        <div className="text-xs tracking-widest opacity-60 uppercase mb-4">Admin Panel</div>
        <nav className="space-y-1">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/admin" }}
              activeProps={{ className: "bg-primary/20 text-primary-glow" }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm hover:bg-background/10 transition">
              <n.icon className="h-4 w-4" /> {n.label}
            </Link>
          ))}
        </nav>
        <button onClick={logout} className="mt-8 flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm w-full hover:bg-background/10">
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </aside>
      <div className="flex-1 p-6 sm:p-10">
        <Outlet />
      </div>
    </div>
  );
}

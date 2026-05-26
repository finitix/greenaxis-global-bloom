import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag, Leaf } from "lucide-react";
import { useQuoteBag } from "./quote-bag-context";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Plants" },
  { to: "/master-list", label: "Master List" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, setOpen: openBag } = useQuoteBag();
  const { location } = useRouterState();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const transparent = isHome && !scrolled;

  return (
    <header className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-500",
      transparent ? "bg-transparent" : "glass border-b border-border/60"
    )}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center transition-colors", transparent ? "bg-white/10 backdrop-blur" : "bg-gradient-primary")}>
            <Leaf className={cn("h-5 w-5", transparent ? "text-white" : "text-primary-foreground")} />
          </div>
          <div className={cn("font-display font-bold leading-tight", transparent ? "text-white" : "text-foreground")}>
            <div className="text-base sm:text-lg">GreenAxis</div>
            <div className="text-[9px] tracking-[0.3em] opacity-70">EXPORTS</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-primary" }}
              inactiveProps={{ className: transparent ? "text-white/90 hover:text-white" : "text-foreground/80 hover:text-foreground" }}
              className="px-4 py-2 text-sm font-medium transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => openBag(true)}
            className={cn("relative h-10 w-10 rounded-full flex items-center justify-center transition-colors", transparent ? "text-white hover:bg-white/10" : "hover:bg-secondary")}
            aria-label="Quote bag"
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-gradient-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">{count}</span>
            )}
          </button>
          <Link to="/contact" className="hidden md:inline-flex rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft hover:opacity-90 transition">
            Get Quote
          </Link>
          <button onClick={() => setOpen(!open)} className={cn("lg:hidden h-10 w-10 rounded-full flex items-center justify-center", transparent && !open ? "text-white" : "text-foreground")} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden glass border-t border-border/60 animate-fade-in">
          <div className="px-5 py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="py-3 text-base font-medium border-b border-border/40 last:border-0">{n.label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

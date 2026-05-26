import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Instagram } from "lucide-react";
import logoImg from "@/assets/logo.png";
import { SITE } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="mt-32 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-12 w-12 rounded-xl bg-white p-1.5 flex items-center justify-center">
              <img src={logoImg} alt="GreenAxis Exports" className="h-full w-full object-contain" />
            </div>
            <div className="font-display font-bold">
              <div>GreenAxis</div>
              <div className="text-[10px] tracking-[0.3em] opacity-60">EXPORTS</div>
            </div>
          </div>
          <p className="text-sm opacity-70 leading-relaxed">Premium bulk plant supply, export and landscaping solutions from Kadiyam — India's nursery capital.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-4 tracking-wider uppercase opacity-80">Explore</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li><Link to="/products">All Plants</Link></li>
            <li><Link to="/master-list">Plant Master List</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/admin">Admin</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-4 tracking-wider uppercase opacity-80">Categories</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li>Indoor Plants</li><li>Palms</li><li>Avenue Trees</li>
            <li>Flowering Plants</li><li>Fruit Plants</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-4 tracking-wider uppercase opacity-80">Contact</h4>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 opacity-60" /><div>{SITE.phones.map((p) => <div key={p}>{p}</div>)}</div></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 opacity-60" />{SITE.email}</li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 opacity-60" />{SITE.location}</li>
            <li><a href={SITE.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary-glow"><Instagram className="h-4 w-4" />@greenaxisexports</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10 py-6 text-center text-xs opacity-50">
        © {new Date().getFullYear()} GreenAxis Exports. All rights reserved.
      </div>
    </footer>
  );
}

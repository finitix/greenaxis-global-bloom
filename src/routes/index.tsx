import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowRight, MessageCircle, Truck, Globe2, Leaf, Award, Users, Sprout, Phone } from "lucide-react";
import heroImg from "@/assets/hero-nursery.jpg";
import waterAppleImg from "@/assets/about-water-apple.png";
import catIndoor from "@/assets/cat-indoor.jpg";
import catPalms from "@/assets/cat-palms.jpg";
import catFlowering from "@/assets/cat-flowering.jpg";
import catFruit from "@/assets/cat-fruit.jpg";
import catAvenue from "@/assets/cat-avenue.jpg";
import catLandscape from "@/assets/cat-landscape.jpg";
import { LeafParticles } from "@/components/site/leaf-particles";
import { SITE, waLink } from "@/lib/site-config";
import { supabase } from "@/integrations/supabase/client";
import { ProductQuickView, type QuickViewProduct } from "@/components/site/product-quick-view";


import { abs, LOCAL_BUSINESS_JSONLD, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "GreenAxis Exports — Premium Bulk Plant Supply from Kadiyam" },
      { name: "description", content: "Bulk plant exporter from Kadiyam with 2000+ nursery network. Ornamental plants, palms, avenue trees & landscaping for builders, resorts & international projects." },
      { property: "og:title", content: "GreenAxis Exports — Premium Bulk Plant Supply from Kadiyam" },
      { property: "og:description", content: "Bulk plant exporter from Kadiyam with 2000+ nursery network. Ornamental plants, palms, avenue trees & landscaping." },
      { property: "og:url", content: SITE_URL },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(LOCAL_BUSINESS_JSONLD) }],
  }),
});

const CATS = [
  { name: "Indoor Plants", slug: "indoor", img: catIndoor },
  { name: "Palms", slug: "palms", img: catPalms },
  { name: "Flowering Plants", slug: "flowering", img: catFlowering },
  { name: "Fruit Plants", slug: "fruit", img: catFruit },
  { name: "Avenue Trees", slug: "avenue-trees", img: catAvenue },
  { name: "Landscaping", slug: "landscaping", img: catLandscape },
];

const WHY = [
  { icon: Sprout, t: "Direct from Kadiyam", d: "India's largest nursery hub at source pricing." },
  { icon: Users, t: "2000+ Nursery Network", d: "Any variety, any volume, any season." },
  { icon: Truck, t: "Reliable Transport", d: "Pan-India logistics & export packaging." },
  { icon: Globe2, t: "Export Ready", d: "UAE, Qatar, Saudi Arabia & beyond." },
  { icon: Award, t: "Premium Quality", d: "Hand-graded, disease-free, healthy plants." },
  { icon: Leaf, t: "Landscaping Support", d: "Design, supply & on-site installation." },
];

const TESTIMONIALS = [
  { n: "Rajesh Kumar", r: "Landscape Architect, Dubai", q: "GreenAxis delivered 4,000 plants to our Dubai villa project on time and in perfect condition. Truly international standard." },
  { n: "Mehmet Al-Saud", r: "Resort Developer, Qatar", q: "From sourcing rare palms to coordinating sea freight — flawless execution. Our go-to partner for Middle East projects." },
  { n: "Priya Reddy", r: "Builder, Hyderabad", q: "1,200 avenue trees for our township, delivered in three weeks. Quality and pricing both unbeatable." },
];

function HomePage() {
  const [quickView, setQuickView] = useState<QuickViewProduct | null>(null);
  const { data: featured } = useQuery({
    queryKey: ["featured-products"],
    queryFn: async () => {
      const { data } = await supabase.from("products").select("*").eq("featured", true).limit(6);
      return data ?? [];
    },
  });


  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        <img src={heroImg} alt="Kadiyam nursery" className="absolute inset-0 h-full w-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-hero-overlay" />
        <LeafParticles count={18} />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-24 pb-16 w-full">
          <div className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs font-medium tracking-wider uppercase animate-fade-in">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-pulse" /> Trusted by 200+ projects worldwide
            </div>
            <h1 className="mt-6 font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.05] animate-fade-up">
              Premium Bulk Plants.<br />
              <span className="text-primary-glow">Exported from Kadiyam.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed animate-fade-up" style={{ animationDelay: "0.15s" }}>
              Supplying ornamental plants, palms, avenue trees and landscaping plants for builders, resorts, villas, farmhouses and international projects.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant hover:opacity-90 transition">
                Explore Plants <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={waLink("Hello, I'd like to get the best bulk quote.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full glass-dark px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition">
                <MessageCircle className="h-4 w-4" /> Get Best Quote
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-widest">SCROLL</div>
      </section>

      {/* ABOUT */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <div className="relative">
            <img src={waterAppleImg} alt="Fresh water apple from Kadiyam orchards" className="rounded-3xl shadow-elegant aspect-[4/5] object-cover w-full" loading="lazy" />
            <div className="absolute -bottom-8 -right-8 hidden md:block bg-gradient-primary text-primary-foreground p-6 rounded-2xl shadow-elegant max-w-[220px]">
              <div className="text-4xl font-bold">2000+</div>
              <div className="text-xs opacity-80 mt-1">Nursery partners across Kadiyam</div>
            </div>
          </div>
          <div>
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">About GreenAxis</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">India's nursery capital, delivered to the world.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              GreenAxis Exports is a premium bulk plant supplier rooted in Kadiyam — Andhra Pradesh, the largest nursery hub of India. We connect a network of over <strong className="text-foreground">2,000 specialised nurseries</strong> with builders, resorts, villas, landscape architects and international projects in the Gulf and beyond.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From a single mango sapling to 10,000-plant landscape orders, our supply chain, quality grading and export logistics let you source any variety at scale — without compromise.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {[{n:"5000+", l:"Plant Varieties"},{n:"500+", l:"Bulk Orders"},{n:"15+", l:"Export Countries"},{n:"100%", l:"Quality Assured"}].map((s) => (
                <div key={s.l}>
                  <div className="text-3xl font-bold text-gradient-primary">{s.n}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO */}
      <section className="py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Inside Kadiyam</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">A look at our nurseries</h2>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-elegant aspect-video bg-foreground">
            <video src="/videos/kadiyam-aerial.mp4" autoPlay muted loop playsInline className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Why GreenAxis</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">Built for serious projects.</h2>
          </div>
          <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-3">

            {WHY.map((w) => (
              <div key={w.t} className="group p-4 sm:p-8 rounded-2xl border bg-card hover-lift">
                <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground mb-5 group-hover:scale-110 transition">
                  <w.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold">{w.t}</h3>
                <p className="text-sm text-muted-foreground mt-2">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      {featured && featured.length > 0 && (
        <section className="py-24 bg-surface">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Featured</span>
                <h2 className="mt-3 text-3xl sm:text-5xl font-bold">Top picks this season</h2>
              </div>
              <Link to="/products" className="text-sm font-semibold text-primary hover:gap-3 inline-flex items-center gap-2 transition-all">View all <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-3 sm:gap-6 grid-cols-2 lg:grid-cols-3">
              {featured.map((p: any) => (
                <button type="button" key={p.id} onClick={() => setQuickView(p as QuickViewProduct)} className="group block text-left bg-card rounded-2xl overflow-hidden border hover-lift">
                  <div className="aspect-[4/3] bg-secondary overflow-hidden">
                    {p.images?.[0] ? <img src={p.images[0]} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-700" /> : <div className="h-full grid place-items-center text-muted-foreground"><Leaf className="h-12 w-12 opacity-30" /></div>}
                  </div>
                  <div className="p-3 sm:p-5">
                    <div className="text-[10px] sm:text-xs tracking-wider text-primary uppercase truncate">{p.category}</div>
                    <h3 className="font-semibold mt-1 text-sm sm:text-base line-clamp-1">{p.name}</h3>
                    {p.scientific_name && <p className="text-[11px] sm:text-xs italic text-muted-foreground truncate">{p.scientific_name}</p>}
                    {p.approx_price && <div className="mt-2 sm:mt-3 text-xs sm:text-sm"><span className="text-[10px] uppercase tracking-wider text-muted-foreground block sm:inline">Starting From</span> <span className="font-bold">₹{p.approx_price}</span></div>}
                  </div>

                </button>
              ))}

            </div>
          </div>
        </section>
      )}

      {/* CATEGORIES */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Categories</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">Plants for every project</h2>
          </div>
          <div className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-3">
            {CATS.map((c) => (
              <Link to="/products" search={{ category: c.slug } as any} key={c.slug} className="group relative h-48 sm:h-72 rounded-2xl overflow-hidden">
                <img src={c.img} alt={c.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 text-white">
                  <h3 className="text-lg sm:text-2xl font-bold">{c.name}</h3>
                  <div className="mt-1 sm:mt-2 inline-flex items-center gap-2 text-xs sm:text-sm opacity-80 group-hover:gap-4 transition-all">Browse <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" /></div>
                </div>

              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL */}
      <section className="py-24 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="text-xs tracking-[0.3em] text-primary-glow font-semibold uppercase">Global Export</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">From Kadiyam to the world.</h2>
            <p className="mt-6 opacity-70 leading-relaxed">We handle phytosanitary certification, export packaging and freight coordination — so your plants arrive healthy, anywhere.</p>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {["India", "UAE", "Qatar", "Saudi Arabia"].map((c) => (
                <div key={c} className="rounded-xl border border-background/15 p-4 text-center">
                  <Globe2 className="h-5 w-5 mx-auto mb-2 text-primary-glow" />
                  <div className="font-semibold text-sm">{c}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <video src="/videos/kadiyam-1.mp4" autoPlay muted loop playsInline className="rounded-2xl aspect-[3/4] object-cover" />
            <video src="/videos/kadiyam-2.mp4" autoPlay muted loop playsInline className="rounded-2xl aspect-[3/4] object-cover mt-8" />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Testimonials</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">Trusted across continents</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.n} className="bg-card border rounded-2xl p-8 hover-lift">
                <div className="text-5xl text-primary leading-none">"</div>
                <p className="mt-4 text-muted-foreground leading-relaxed">{t.q}</p>
                <footer className="mt-6 pt-6 border-t">
                  <div className="font-semibold">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-10 sm:p-16 text-center text-primary-foreground shadow-elegant">
            <LeafParticles count={10} />
            <h2 className="text-3xl sm:text-5xl font-bold">Looking for bulk plant supply?</h2>
            <p className="mt-4 opacity-90 max-w-xl mx-auto">Tell us your project — we'll send a tailored quote in 24 hours.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white text-primary px-7 py-3.5 text-sm font-semibold hover:scale-105 transition">Get Best Quote</Link>
              <a href={waLink("Hello, I need a quote for bulk plant supply.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-black/20 text-white px-7 py-3.5 text-sm font-semibold hover:bg-black/30 transition">
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
              <a href={`tel:${SITE.phones[0].replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full bg-black/20 text-white px-7 py-3.5 text-sm font-semibold hover:bg-black/30 transition">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProductQuickView product={quickView} open={!!quickView} onOpenChange={(v) => !v && setQuickView(null)} />
    </div>
  );
}


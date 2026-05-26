import { createFileRoute, Link } from "@tanstack/react-router";
import aboutHero from "@/assets/about-hero.jpg";
import aboutWorkers from "@/assets/about-workers.jpg";
import aboutExport from "@/assets/about-export.jpg";
import aboutKadiyam from "@/assets/about-kadiyam.jpg";
import {
  Leaf, Sprout, Globe2, Users, ShieldCheck, Truck, Ship,
  Award, TreePalm, Sparkles, MapPin, Clock, ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — GreenAxis Exports | India's Premier Plant Export House" },
      { name: "description", content: "GreenAxis Exports is a premium bulk plant supplier from Kadiyam, India's biggest nursery hub — 2000+ nurseries, 5000+ varieties, global exports." },
    ],
  }),
});

const TIMELINE = [
  { y: "Origin", t: "Rooted in Kadiyam", d: "Born from the largest nursery ecosystem in India — over 2,000 specialist nurseries spanning 8,000+ acres along the fertile Godavari delta." },
  { y: "Network", t: "2,000+ Nursery Partners", d: "Direct sourcing relationships that let us fulfil orders of any volume, any variety, any season — no middlemen, no markups." },
  { y: "Quality", t: "Hand-Graded Standards", d: "Every plant inspected before dispatch. Disease-free, root-stable, transit-ready, photo-documented for full transparency." },
  { y: "Export", t: "Global Logistics", d: "Phytosanitary certification, climate-controlled packaging and sea-freight coordination to UAE, Qatar, Saudi Arabia and beyond." },
];

const STATS = [
  { n: "2,000+", l: "Nursery Partners" },
  { n: "5,000+", l: "Plant Varieties" },
  { n: "200+", l: "Projects Delivered" },
  { n: "15+", l: "Countries Served" },
];

const CAPABILITIES = [
  { icon: TreePalm, t: "Mature Specimen Trees", d: "Tall palms, avenue trees and field-grown specimens up to 12+ metres, professionally root-balled for transplant." },
  { icon: Sprout, t: "Volume Production", d: "Container-grown shrubs, indoor plants and groundcovers — single-order capacity of 50,000+ units." },
  { icon: ShieldCheck, t: "Quality Assurance", d: "Multi-stage grading: variety verification, pest inspection, root health, transit readiness." },
  { icon: Ship, t: "Export Documentation", d: "Phytosanitary certificates, fumigation, customs paperwork, FCL/LCL sea freight to Gulf & SE Asia." },
  { icon: Truck, t: "Pan-India Delivery", d: "Climate-controlled trucks with experienced drivers — door-to-site delivery across India." },
  { icon: Sparkles, t: "Landscape Support", d: "Design consultation, on-site installation crews and post-planting maintenance guidance." },
];

const PROCESS = [
  { n: "01", t: "Enquiry", d: "Share your plant list, quantities and delivery location via WhatsApp, form or the Quote Bag." },
  { n: "02", t: "Quote", d: "We confirm availability across 2,000+ partner nurseries and send a transparent, itemised quotation within 24 hours." },
  { n: "03", t: "Selection", d: "Photo and video verification of every batch before you confirm. Optional in-person inspection at our Kadiyam yards." },
  { n: "04", t: "Packing", d: "Hand-selected plants are root-balled, jute-wrapped or potted, and crated for the journey ahead." },
  { n: "05", t: "Dispatch", d: "Climate-controlled trucks for India; phytosanitary-certified ocean freight for export. Real-time tracking provided." },
  { n: "06", t: "Aftercare", d: "Planting guidance, watering schedules and replacement support for any transit losses." },
];

const SERVING = [
  "Real estate developers & townships",
  "Luxury resorts, hotels & spas",
  "Private villas & farmhouses",
  "Government & municipal projects",
  "International landscape contractors",
  "Botanical gardens & theme parks",
];

function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Our Story</span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-bold">India's nursery capital, delivered with intent.</h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            GreenAxis Exports is a premium bulk plant supplier and exporter based in <strong className="text-foreground">Kadiyam, Andhra Pradesh</strong> — the largest and most diverse nursery hub of India. We exist to make sourcing serious quantities of healthy, world-class plants effortless for landscapers, builders, resorts, villas and export buyers.
          </p>
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Kadiyam, India</span>
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Est. since the soil itself</span>
          </div>
        </div>

        <div className="mt-16 aspect-[21/9] rounded-3xl overflow-hidden shadow-elegant">
          <video src="/videos/kadiyam-aerial.mp4" autoPlay muted loop playsInline className="h-full w-full object-cover" />
        </div>
      </section>

      {/* STATS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.l} className="text-center p-8 rounded-2xl border bg-card hover-lift">
              <div className="text-4xl sm:text-5xl font-bold text-gradient-primary">{s.n}</div>
              <div className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* THE KADIYAM STORY */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 lg:grid-cols-2 items-center">
          <img src={aboutKadiyam} alt="Kadiyam nursery rows" className="rounded-3xl shadow-soft aspect-[4/3] object-cover" loading="lazy" />
          <div>
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">About Kadiyam</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">The world's most prolific nursery belt.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Stretching along the fertile Godavari delta in East Godavari district, Kadiyam is home to over 2,000 nurseries producing more than 5,000 plant varieties. The region's perfect tropical microclimate, alluvial soils, three generations of horticultural expertise and a deeply integrated supply chain make it unmatched globally for both volume and variety.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From rare ornamentals to mature avenue trees and decorative palms — what takes weeks to source elsewhere is often available within hours here. GreenAxis sits at the centre of this ecosystem, aggregating supply, enforcing quality, and connecting it to projects across India and the Gulf.
            </p>
            <Link to="/products" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
              Explore the catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* VIDEO 1 */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-elegant">
              <video src="/videos/kadiyam-1.mp4" autoPlay muted loop playsInline className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Inside Our Yards</span>
              <h3 className="mt-3 text-3xl sm:text-4xl font-bold">Hectares of healthy, hand-tended plants.</h3>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Our partner network gives you instant access to mature specimens that have been growing in field conditions for years — not weeks. Every plant in this footage is part of our active export-ready inventory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">What We Do</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">End-to-end plant supply, done properly.</h2>
            <p className="mt-4 text-muted-foreground">From a single rare palm to 50,000 hedging shrubs — we handle sourcing, grading, packing and delivery.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c) => (
              <div key={c.t} className="p-7 rounded-2xl border bg-card hover-lift">
                <div className="h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground grid place-items-center">
                  <c.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKERS IMAGE BAND */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Our People</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">Three generations of horticultural craft.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Every plant that ships from GreenAxis passes through the hands of skilled horticulturists who have been growing in Kadiyam for decades. They know which sapling is ready, which one needs another month, and which variety will thrive in Dubai versus Doha.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We pay fair wages, invest in safe working conditions and partner with women-led nurseries across the region — because premium plants begin with people who care.
            </p>
          </div>
          <img src={aboutWorkers} alt="Nursery workers hand-grading plants" className="rounded-3xl shadow-soft aspect-[4/3] object-cover order-first lg:order-last" loading="lazy" />
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">How We Work</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">From enquiry to on-site, in six steps.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((p) => (
              <div key={p.n} className="p-7 rounded-2xl border bg-card hover-lift">
                <div className="text-xs font-bold tracking-widest text-primary">{p.n}</div>
                <h3 className="mt-2 text-xl font-semibold">{p.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO 2 + EXPORT */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            <div className="flex flex-col justify-center order-2 lg:order-1">
              <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Built for Export</span>
              <h3 className="mt-3 text-3xl sm:text-4xl font-bold">Ocean-ready packing, phyto-certified.</h3>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Plants destined for Dubai, Doha or Riyadh are root-balled in moisture-retaining substrate, jute-wrapped and crated for sea voyage. We handle every customs and phytosanitary document in-house so containers move without delay.
              </p>
              <ul className="mt-6 space-y-2 text-sm">
                {["Phytosanitary certificate (India APEDA)", "Climate-controlled reefer or insulated dry containers", "FCL & LCL coordination via Chennai / Vizag ports", "Live-tracked door-to-port logistics"].map((l) => (
                  <li key={l} className="flex items-start gap-2"><Leaf className="h-4 w-4 text-primary mt-0.5 shrink-0" /><span className="text-muted-foreground">{l}</span></li>
                ))}
              </ul>
            </div>
            <div className="aspect-video rounded-3xl overflow-hidden shadow-elegant order-1 lg:order-2">
              <video src="/videos/kadiyam-2.mp4" autoPlay muted loop playsInline className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* EXPORT IMAGE BAND */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative rounded-3xl overflow-hidden shadow-elegant aspect-[21/9]">
            <img src={aboutExport} alt="Export-ready plants packed in crates" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            <div className="relative h-full flex items-center p-8 sm:p-16">
              <div className="max-w-xl text-white">
                <span className="text-xs tracking-[0.3em] text-primary-glow font-semibold uppercase">Global Reach</span>
                <h3 className="mt-3 text-3xl sm:text-4xl font-bold">India to the world, one container at a time.</h3>
                <p className="mt-4 text-white/85 leading-relaxed">
                  Active exports to UAE, Qatar, Saudi Arabia, Oman, Bahrain, Kuwait, Maldives, Sri Lanka and Singapore. Inbound enquiries welcome from anywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Who We Serve</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">Trusted by serious projects.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              From single-villa landscapes to township-scale roll-outs and five-star resort openings, GreenAxis is the bulk-plant partner behind some of the most ambitious projects in India and the Gulf.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3">
            {SERVING.map((s) => (
              <li key={s} className="flex items-start gap-3 p-4 rounded-xl border bg-card">
                <Leaf className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-sm font-medium">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TIMELINE / VALUES */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Our Journey</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">From sapling to site.</h2>
          </div>
          <div className="space-y-8">
            {TIMELINE.map((t, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center font-bold">{i + 1}</div>
                  {i < TIMELINE.length - 1 && <div className="flex-1 w-px bg-border mt-2" />}
                </div>
                <div className="flex-1 pb-8">
                  <div className="text-xs tracking-wider text-primary font-semibold uppercase">{t.y}</div>
                  <h3 className="text-xl font-semibold mt-1">{t.t}</h3>
                  <p className="text-muted-foreground mt-2">{t.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MVV */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
          {[
            { icon: Sprout, n: "Vision", d: "Make Kadiyam the world's most trusted source for premium plants." },
            { icon: Leaf, n: "Mission", d: "Effortless bulk plant procurement for serious projects worldwide." },
            { icon: Users, n: "Values", d: "Honesty in grading, transparency in pricing, reliability in delivery." },
            { icon: Globe2, n: "Reach", d: "India-wide supply, Gulf exports, growing global presence." },
          ].map((v) => (
            <div key={v.n} className="p-8 rounded-2xl border bg-card hover-lift">
              <v.icon className="h-8 w-8 text-primary mx-auto" />
              <h3 className="mt-4 text-lg font-semibold">{v.n}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-3xl bg-gradient-primary text-primary-foreground p-12 sm:p-16 text-center shadow-elegant">
            <Award className="h-10 w-10 mx-auto opacity-90" />
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold">Let's plant your next project.</h2>
            <p className="mt-4 opacity-90 max-w-xl mx-auto">Share your requirements and our team will respond within 24 hours with availability, pricing and timelines.</p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-7 py-3 text-sm font-semibold hover:opacity-90 transition">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-7 py-3 text-sm font-semibold border border-white/30 hover:bg-white/25 transition">
                Browse Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

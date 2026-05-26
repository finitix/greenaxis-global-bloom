import { createFileRoute } from "@tanstack/react-router";
import aboutImg from "@/assets/about-kadiyam.jpg";
import { Leaf, Sprout, Globe2, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({ meta: [{ title: "About — GreenAxis Exports" }, { name: "description", content: "GreenAxis Exports is a premium bulk plant supplier from Kadiyam, India's biggest nursery hub." }] }),
});

const TIMELINE = [
  { y: "Origin", t: "Rooted in Kadiyam", d: "Born from the largest nursery ecosystem in India — over 2,000 specialist nurseries spanning 8,000+ acres." },
  { y: "Network", t: "2,000+ Nursery Partners", d: "Direct sourcing relationships that let us fulfil orders of any volume, any variety, any season." },
  { y: "Quality", t: "Hand-Graded Standards", d: "Every plant inspected before dispatch. Disease-free, root-stable, transit-ready." },
  { y: "Export", t: "Global Logistics", d: "Phytosanitary certification, climate-controlled packaging and sea-freight coordination to UAE, Qatar, Saudi Arabia." },
];

function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Our Story</span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-bold">India's nursery capital, delivered with intent.</h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            GreenAxis Exports is a premium bulk plant supplier and exporter based in <strong className="text-foreground">Kadiyam, Andhra Pradesh</strong> — the largest and most diverse nursery hub of India. We exist to make sourcing serious quantities of healthy, world-class plants effortless for landscapers, builders, resorts, villas and export buyers.
          </p>
        </div>

        <div className="mt-16 aspect-[21/9] rounded-3xl overflow-hidden shadow-elegant">
          <video src="/videos/kadiyam-aerial.mp4" autoPlay muted loop playsInline className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 lg:grid-cols-2 items-center">
          <img src={aboutImg} alt="Kadiyam nurseries aerial" className="rounded-3xl shadow-soft" loading="lazy" />
          <div>
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">About Kadiyam</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold">The world's most prolific nursery belt.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Stretching along the fertile Godavari delta, Kadiyam is home to over 2,000 nurseries producing more than 5,000 plant varieties. The region's perfect microclimate, generations of horticultural expertise and integrated supply chain make it unmatched globally for both volume and variety.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              GreenAxis sits at the centre of this ecosystem — aggregating supply, enforcing quality, and connecting it to projects across India and the Gulf.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">How We Work</span>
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

      <section className="py-24">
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
    </div>
  );
}

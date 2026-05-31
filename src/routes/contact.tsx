import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, MessageCircle, Instagram } from "lucide-react";
import { SITE, waLink } from "@/lib/site-config";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import ficus1 from "@/assets/contact-ficus-1.jpg";
import ficus2 from "@/assets/contact-ficus-2.jpg";
import aboutKadiyam from "@/assets/about-kadiyam.jpg";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact GreenAxis Exports — Wholesale Plant Enquiries Kadiyam" },
      { name: "description", content: "Get a bulk plant quote from GreenAxis Exports, Kadiyam. WhatsApp, phone & email enquiry for builders, landscapers, resorts and international plant buyers." },
      { property: "og:title", content: "Contact GreenAxis Exports" },
      { property: "og:description", content: "Get a bulk plant quote from GreenAxis Exports, Kadiyam." },
      { property: "og:url", content: "https://greenaxis-exports-forge.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://greenaxis-exports-forge.lovable.app/contact" }],
  }),
});

const schema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(30).optional(),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1).max(5000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);
    const { error } = await supabase.from("contact_messages").insert(parsed.data);
    setLoading(false);
    if (error) toast.error(error.message);
    else { toast.success("Message sent! We'll reply within 24 hours."); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }
  }

  const cards = [
    { icon: Phone, t: "Call Us", v: SITE.phones.join("  •  "), href: `tel:${SITE.phones[0].replace(/\s/g,"")}` },
    { icon: MessageCircle, t: "WhatsApp", v: SITE.phones[0], href: waLink("Hello GreenAxis") },
    { icon: Mail, t: "Email", v: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Instagram, t: "Instagram", v: "@greenaxisexports", href: SITE.instagram },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-20 sm:pb-24 relative overflow-hidden">
      {/* premium decorative backdrop */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-primary/8 via-primary/3 to-transparent pointer-events-none" />
      <div aria-hidden className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute top-40 -left-20 h-72 w-72 rounded-full bg-primary-glow/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-[10px] sm:text-xs tracking-[0.3em] text-primary font-semibold uppercase">Get In Touch</span>
          <h1 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Let's grow <span className="text-gradient-primary">something together.</span>
          </h1>
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-primary/60" />
            <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase text-primary/80 font-semibold">Replies within 24 hours</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-primary/60" />
          </div>
          <p className="mt-5 text-muted-foreground max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Tell us about your project — bulk supply, landscaping, or international export. Our team will craft a tailored quote for you.
          </p>
        </div>

        <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4 mb-12 sm:mb-16">
          {cards.map((c, i) => (
            <a
              key={c.t}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="group relative p-5 sm:p-6 rounded-2xl border border-border/60 bg-card/80 backdrop-blur hover-lift overflow-hidden"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition" />
              <div className="relative">
                <div className="h-11 w-11 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center mb-3 sm:mb-4 shadow-soft group-hover:scale-110 transition">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase font-semibold">{c.t}</div>
                <div className="mt-1 font-semibold text-xs sm:text-sm break-words">{c.v}</div>
              </div>
            </a>
          ))}
        </div>

        <div className="grid gap-8 lg:gap-12 lg:grid-cols-2">
          <form onSubmit={submit} className="bg-card/90 backdrop-blur border border-border/60 rounded-3xl p-6 sm:p-8 lg:p-10 space-y-4 shadow-elegant">
            <div className="mb-2">
              <h2 className="text-2xl sm:text-3xl font-bold">Send a message</h2>
              <p className="text-sm text-muted-foreground mt-1">All fields marked * are required.</p>
            </div>
            <Input placeholder="Your name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-12 rounded-xl" autoComplete="name" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input placeholder="Email *" type="email" inputMode="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-12 rounded-xl" />
              <Input placeholder="Phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-12 rounded-xl" />
            </div>
            <Input placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="h-12 rounded-xl" />
            <Textarea rows={5} placeholder="Tell us about your project *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-xl resize-none" />
            <Button type="submit" disabled={loading} className="w-full bg-gradient-primary text-primary-foreground h-12 rounded-full text-sm font-semibold shadow-soft hover:opacity-90">
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <img src={ficus1} alt="Ficus topiary specimen" className="rounded-2xl aspect-[3/4] object-cover shadow-soft w-full" loading="lazy" />
              <img src={ficus2} alt="Ficus topiary cloud-pruned" className="rounded-2xl aspect-[3/4] object-cover shadow-soft mt-6 sm:mt-8 w-full" loading="lazy" />
            </div>
            <img src={aboutKadiyam} alt="Aerial view of Kadiyam nursery rows" className="rounded-2xl w-full aspect-[16/10] object-cover shadow-soft" loading="lazy" />
            <div className="p-5 sm:p-6 bg-foreground text-background rounded-2xl flex items-start gap-3 shadow-elegant">
              <MapPin className="h-5 w-5 mt-0.5 text-primary-glow flex-shrink-0" />
              <div className="min-w-0">
                <div className="font-semibold">Visit our hub</div>
                <div className="text-sm opacity-70 mt-1 break-words">{SITE.location}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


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
  head: () => ({ meta: [{ title: "Contact — GreenAxis Exports" }] }),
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
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <span className="text-xs tracking-[0.3em] text-primary font-semibold uppercase">Get In Touch</span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-bold">Let's grow something together.</h1>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Tell us about your project — bulk supply, landscaping or export. We reply within 24 hours.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {cards.map((c) => (
            <a key={c.t} href={c.href} target="_blank" rel="noreferrer" className="p-6 rounded-2xl border bg-card hover-lift">
              <c.icon className="h-6 w-6 text-primary mb-3" />
              <div className="text-xs tracking-wider text-muted-foreground uppercase">{c.t}</div>
              <div className="mt-1 font-semibold text-sm">{c.v}</div>
            </a>
          ))}
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <form onSubmit={submit} className="bg-card border rounded-3xl p-8 space-y-4">
            <h2 className="text-2xl font-bold">Send a message</h2>
            <Input placeholder="Your name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Email *" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <Input placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            <Textarea rows={5} placeholder="Tell us about your project *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <Button type="submit" disabled={loading} className="w-full bg-gradient-primary text-primary-foreground h-12 rounded-full">
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <img src={ficus1} alt="Ficus topiary specimen" className="rounded-2xl aspect-[3/4] object-cover shadow-soft" loading="lazy" />
              <img src={ficus2} alt="Ficus topiary cloud-pruned" className="rounded-2xl aspect-[3/4] object-cover shadow-soft mt-8" loading="lazy" />
            </div>
            <img src={aboutKadiyam} alt="Aerial view of Kadiyam nursery rows" className="rounded-2xl w-full aspect-[16/10] object-cover shadow-soft" loading="lazy" />
            <div className="p-6 bg-foreground text-background rounded-2xl flex items-start gap-3">
              <MapPin className="h-5 w-5 mt-0.5 text-primary-glow" />
              <div>
                <div className="font-semibold">Visit our hub</div>
                <div className="text-sm opacity-70 mt-1">{SITE.location}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

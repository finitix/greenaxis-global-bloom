import { useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, X, Leaf, MessageCircle, Phone, Plus, ExternalLink, ZoomIn } from "lucide-react";
import { useQuoteBag } from "@/components/site/quote-bag-context";
import { waLink } from "@/lib/site-config";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";

export type QuickViewProduct = {
  id: string;
  name: string;
  scientific_name?: string | null;
  category?: string | null;
  variety?: string | null;
  brand?: string | null;
  height_size?: string | null;
  maintenance?: string | null;
  growing_pattern?: string | null;
  soil_specifications?: string | null;
  moq?: string | null;
  availability?: string | null;
  approx_price?: number | string | null;
  description?: string | null;
  images?: string[] | null;
};

export function ProductQuickView({
  product,
  open,
  onOpenChange,
}: {
  product: QuickViewProduct | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [imgIdx, setImgIdx] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [qty, setQty] = useState(1);
  const { add } = useQuoteBag();

  useEffect(() => {
    if (open) { setImgIdx(0); setQty(1); setZoom(false); }
  }, [open, product?.id]);

  if (!product) return null;

  const p = product;
  const images = (p.images ?? []).filter(Boolean);
  const priceText = p.approx_price ? `Starting From ₹${p.approx_price}` : "Price on request";
  const categories = (p.category ?? "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);

  const inquiryMsg =
    `Hello GreenAxis Exports,\n\n` +
    `I'd like the best price for:\n` +
    `• Plant: ${p.name}${p.scientific_name ? ` (${p.scientific_name})` : ""}\n` +
    (categories.length ? `• Category: ${categories.join(", ")}\n` : "") +
    (p.height_size ? `• Height/Size: ${p.height_size}\n` : "") +
    (p.moq ? `• MOQ: ${p.moq}\n` : "") +
    `• Quantity required: ${qty}\n\n` +
    `Please share your best quote, availability and delivery timeline. Thank you!`;

  const specs: [string, any][] = [
    ["MOQ", p.moq],
    ["Height / Size", p.height_size],
    ["Variety", p.variety],
    ["Brand", p.brand],
    ["Availability", p.availability],
    ["Maintenance", p.maintenance],
    ["Growing Pattern", p.growing_pattern],
    ["Soil", p.soil_specifications],
  ];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-5xl w-[96vw] sm:w-[92vw] p-0 overflow-hidden bg-card border-0 max-h-[92vh] [&>button]:hidden">
          <div className="grid lg:grid-cols-2 max-h-[92vh] overflow-y-auto">
            {/* IMAGE */}
            <div className="relative bg-secondary lg:sticky lg:top-0 lg:h-[92vh] flex flex-col">
              <button
                onClick={() => onOpenChange(false)}
                className="lg:hidden absolute top-3 right-3 z-20 h-9 w-9 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative w-full aspect-square lg:aspect-auto lg:flex-1 lg:min-h-0">

                {images[imgIdx] ? (
                  <button
                    type="button"
                    onClick={() => setZoom(true)}
                    className="group block h-full w-full cursor-zoom-in"
                    aria-label="Zoom image"
                  >
                    <img src={images[imgIdx]} alt={p.name} className="h-full w-full object-cover" />
                    <span className="absolute bottom-3 right-3 h-10 w-10 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur opacity-0 group-hover:opacity-100 transition">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>
                ) : (
                  <div className="h-full grid place-items-center text-muted-foreground">
                    <Leaf className="h-20 w-20 opacity-20" />
                  </div>
                )}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); setImgIdx((imgIdx - 1 + images.length) % images.length); }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-foreground flex items-center justify-center shadow"
                      aria-label="Previous"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setImgIdx((imgIdx + 1) % images.length); }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-foreground flex items-center justify-center shadow"
                      aria-label="Next"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/50 text-white text-xs backdrop-blur">
                      {imgIdx + 1} / {images.length}
                    </div>
                  </>
                )}
              </div>
              {images.length > 1 && (
                <>
                  {/* dot indicators */}
                  <div className="absolute bottom-20 lg:bottom-24 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {images.map((_, i) => (
                      <button
                        key={`dot-${i}`}
                        onClick={() => setImgIdx(i)}
                        aria-label={`Go to image ${i + 1}`}
                        className={`h-2 rounded-full transition-all ${i === imgIdx ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white/80"}`}
                      />
                    ))}
                  </div>
                  {/* thumbnail strip */}
                  <div className="bg-background/95 border-t px-3 py-3 flex gap-2 overflow-x-auto">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setImgIdx(i)}
                        className={`h-14 w-14 rounded-lg overflow-hidden flex-shrink-0 border-2 transition ${i === imgIdx ? "border-primary scale-105" : "border-transparent opacity-70 hover:opacity-100"}`}
                      >
                        <img src={img} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* DETAILS */}
            <div className="p-5 sm:p-7 relative">
              <button
                onClick={() => onOpenChange(false)}
                className="hidden lg:flex absolute top-4 right-4 h-9 w-9 rounded-full bg-secondary hover:bg-accent items-center justify-center"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              {categories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <span key={c} className="text-[10px] tracking-[0.2em] uppercase font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                      {c}
                    </span>
                  ))}
                </div>
              )}
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold leading-tight pr-10">{p.name}</h2>
              {p.scientific_name && <p className="mt-1 italic text-muted-foreground">{p.scientific_name}</p>}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Starting From</div>
                  <div className="text-2xl sm:text-3xl font-bold text-gradient-primary">
                    {p.approx_price ? `₹${p.approx_price}` : "On request"}
                  </div>
                </div>
                <a
                  href={waLink(inquiryMsg)}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white px-5 h-11 text-sm font-semibold shadow-soft"
                >
                  <MessageCircle className="h-4 w-4" /> Get Best Price
                </a>
              </div>

              {p.description && (
                <p className="mt-5 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
              )}

              <dl className="mt-5 grid grid-cols-2 gap-2.5 text-sm">
                {specs.filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="bg-secondary rounded-lg px-3 py-2">
                    <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</dt>
                    <dd className="font-medium mt-0.5 text-foreground">{v as string}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="flex items-center border rounded-full">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-11 w-11 hover:bg-secondary rounded-l-full">−</button>
                  <input
                    type="number"
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                    className="w-14 text-center bg-transparent border-0 outline-0"
                  />
                  <button onClick={() => setQty(qty + 1)} className="h-11 w-11 hover:bg-secondary rounded-r-full">+</button>
                </div>
                <Button
                  onClick={() => {
                    add({ id: p.id, name: p.name, scientific_name: p.scientific_name, category: p.category, quantity: qty } as any);
                    toast.success("Added to quote");
                  }}
                  className="flex-1 min-w-[140px] bg-gradient-primary text-primary-foreground rounded-full h-11"
                >
                  <Plus className="h-4 w-4 mr-1.5" /> Add to Quote
                </Button>
              </div>

              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={waLink(`Please call me back regarding ${p.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 rounded-full border h-11 text-sm font-semibold hover:bg-secondary"
                >
                  <Phone className="h-4 w-4" /> Request Call
                </a>
                <Link
                  to="/products/$id"
                  params={{ id: p.id }}
                  onClick={() => onOpenChange(false)}
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background h-11 text-sm font-semibold hover:opacity-90"
                >
                  <ExternalLink className="h-4 w-4" /> Full Page
                </Link>
              </div>

              <p className="mt-4 text-xs text-muted-foreground">{priceText}{p.moq ? ` · MOQ ${p.moq}` : ""}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* FULLSCREEN ZOOM */}
      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-w-6xl w-[98vw] p-0 bg-black/95 border-0 [&>button]:hidden">
          <div className="relative">
            <button onClick={() => setZoom(false)} className="absolute top-3 right-3 z-10 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[4/3] sm:aspect-video flex items-center justify-center">
              {images[imgIdx] && <img src={images[imgIdx]} alt={p.name} className="max-h-[85vh] max-w-full object-contain" />}
            </div>
            {images.length > 1 && (
              <>
                <button onClick={() => setImgIdx((imgIdx - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur" aria-label="Previous">
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button onClick={() => setImgIdx((imgIdx + 1) % images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur" aria-label="Next">
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

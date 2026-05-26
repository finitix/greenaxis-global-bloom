import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site-config";

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hello GreenAxis Exports, I'd like to enquire about bulk plant supply.")}
      target="_blank" rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-elegant hover:scale-110 transition-transform animate-float"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}

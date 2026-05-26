export const SITE = {
  brand: "GreenAxis Exports",
  tagline: "Premium Bulk Plant Supply & Export Solutions",
  whatsapp: "919515271439",
  phones: ["+91 95152 71439", "+91 78158 79588"],
  email: "greenaxisexports@gmail.com",
  instagram: "https://instagram.com/greenaxisexports",
  location: "Kadiyam, Andhra Pradesh, India",
  mapEmbed: "https://www.google.com/maps?q=Kadiyam,+Andhra+Pradesh,+India&output=embed",
};

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

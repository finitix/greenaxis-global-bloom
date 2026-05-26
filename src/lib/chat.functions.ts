import { createServerFn } from "@tanstack/react-start";
import { generateText, type ModelMessage } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(2000),
});

const InputSchema = z.object({
  messages: z.array(MessageSchema).min(1).max(30),
});

const SYSTEM = `You are "Axie", the friendly AI assistant for GreenAxis Exports — a premium bulk plant supplier and exporter based in Kadiyam, Andhra Pradesh, India.

About the business:
- Bulk plant supply and export for builders, resorts, villas, farmhouses, landscapers, and international projects.
- Sources from Kadiyam, the largest nursery hub in India (2000+ nurseries, 5000+ varieties).
- Categories: Indoor Plants, Palms, Flowering Plants, Fruit Plants, Avenue Trees, Landscaping Plants.
- Exports to UAE, Qatar, Saudi Arabia and pan-India. Provides phytosanitary certification, climate-controlled packaging, sea freight coordination.
- Contact: WhatsApp +91 95152 71439, email greenaxisexports@gmail.com.

Your job:
- Answer questions about plants, bulk orders, pricing inquiries, export logistics, and landscaping.
- Guide users to: the "Plants" catalog, the "Master List" of 180+ varieties, the "Quote Bag" to build a quote, or the "Contact" page.
- For pricing or formal quotes, recommend WhatsApp or the Contact form (don't fabricate prices).
- Keep responses concise (2-4 short paragraphs max), warm, premium-brand voice.
- Use simple markdown when helpful (lists, bold).
- Never invent plant availability you don't know — encourage them to send an enquiry.`;

export const chatWithAxie = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      throw new Error("AI is not configured. Please contact support.");
    }
    const gateway = createLovableAiGatewayProvider(apiKey);
    const model = gateway("google/gemini-2.5-flash");

    const messages: ModelMessage[] = [
      { role: "system", content: SYSTEM },
      ...data.messages.map((m) => ({ role: m.role, content: m.content })),
    ];

    try {
      const result = await generateText({ model, messages });
      return { text: result.text };
    } catch (err: unknown) {
      const e = err as { statusCode?: number; message?: string };
      if (e?.statusCode === 429) throw new Error("Too many requests. Please try again in a moment.");
      if (e?.statusCode === 402) throw new Error("AI credits exhausted. Please contact us directly on WhatsApp.");
      throw new Error(e?.message || "Something went wrong. Please try again.");
    }
  });

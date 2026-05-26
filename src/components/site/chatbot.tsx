import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { MessageCircle, X, Send, Leaf, ExternalLink } from "lucide-react";
import { chatWithAxie } from "@/lib/chat.functions";
import { waLink } from "@/lib/site-config";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hi 🌿 I'm **Axie**, your GreenAxis assistant. Ask me about our plant catalog, bulk pricing, export logistics, or building a quote.",
};

const QUICK = [
  "What plants do you export?",
  "Do you ship to UAE?",
  "How do I get a bulk quote?",
];

function renderMarkdown(text: string) {
  // tiny markdown: **bold**, *italic*, lists, line breaks
  const html = text
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, "• $1")
    .replace(/\n/g, "<br />");
  return { __html: html };
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chat = useServerFn(chatWithAxie);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  const send = async (text: string) => {
    const value = text.trim();
    if (!value || loading) return;
    setInput("");
    const next = [...messages, { role: "user" as const, content: value }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await chat({ data: { messages: next.filter((m) => m !== GREETING) } });
      setMessages((m) => [...m, { role: "assistant", content: res.text }]);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Connection issue. Please try again.";
      setMessages((m) => [...m, { role: "assistant", content: `⚠️ ${msg}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-elegant hover:scale-110 transition-transform"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
        {!open && (
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-primary-glow ring-2 ring-background animate-pulse" />
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[600px] max-h-[80vh] rounded-3xl bg-card border shadow-elegant flex flex-col overflow-hidden animate-fade-up">
          {/* Header */}
          <div className="bg-gradient-primary text-primary-foreground p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur grid place-items-center">
              <Leaf className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="font-semibold flex items-center gap-2">
                Axie <span className="h-2 w-2 rounded-full bg-green-300 animate-pulse" />
              </div>
              <div className="text-xs opacity-80">GreenAxis AI Assistant • Online</div>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-surface/40">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-sm bg-primary text-primary-foreground px-4 py-2.5 text-sm leading-relaxed shadow-soft"
                      : "max-w-[90%] text-sm leading-relaxed text-foreground"
                  }
                  dangerouslySetInnerHTML={m.role === "assistant" ? renderMarkdown(m.content) : undefined}
                >
                  {m.role === "user" ? m.content : null}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 px-1 py-2">
                  <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="pt-2 flex flex-wrap gap-2">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="text-xs px-3 py-1.5 rounded-full border border-border bg-card hover:bg-accent transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t bg-card p-3">
            <div className="flex items-end gap-2 rounded-2xl bg-secondary p-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                placeholder="Ask about plants, pricing, export…"
                className="flex-1 resize-none bg-transparent text-sm outline-none px-2 py-1.5 max-h-32"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || loading}
                className="h-9 w-9 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center disabled:opacity-40 hover:opacity-90 transition"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <a
              href={waLink("Hello GreenAxis Exports, I'd like to enquire about bulk plant supply.")}
              target="_blank" rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground hover:text-primary transition"
            >
              Prefer human? Chat on WhatsApp <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}

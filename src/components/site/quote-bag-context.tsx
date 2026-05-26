import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type QuoteItem = {
  id: string;
  name: string;
  scientific_name?: string | null;
  category?: string | null;
  quantity: number;
};

type Ctx = {
  items: QuoteItem[];
  isOpen: boolean;
  setOpen: (v: boolean) => void;
  add: (i: Omit<QuoteItem, "quantity"> & { quantity?: number }) => void;
  remove: (id: string) => void;
  update: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
};

const QuoteBagCtx = createContext<Ctx | null>(null);

export function QuoteBagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("greenaxis_quote");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("greenaxis_quote", JSON.stringify(items)); } catch {}
  }, [items]);

  const add: Ctx["add"] = (i) => {
    setItems((prev) => {
      const exists = prev.find((p) => p.id === i.id);
      if (exists) {
        return prev.map((p) => p.id === i.id ? { ...p, quantity: p.quantity + (i.quantity ?? 1) } : p);
      }
      return [...prev, { ...i, quantity: i.quantity ?? 1 }];
    });
    setOpen(true);
  };
  const remove = (id: string) => setItems((p) => p.filter((x) => x.id !== id));
  const update = (id: string, qty: number) => setItems((p) => p.map((x) => x.id === id ? { ...x, quantity: Math.max(1, qty) } : x));
  const clear = () => setItems([]);

  return (
    <QuoteBagCtx.Provider value={{ items, isOpen, setOpen, add, remove, update, clear, count: items.reduce((s, i) => s + i.quantity, 0) }}>
      {children}
    </QuoteBagCtx.Provider>
  );
}

export function useQuoteBag() {
  const ctx = useContext(QuoteBagCtx);
  if (!ctx) throw new Error("useQuoteBag must be inside QuoteBagProvider");
  return ctx;
}

"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Item = { slug: string; qty: number };

type Ctx = {
  items: Item[];
  count: number;
  ready: boolean;
  has: (slug: string) => boolean;
  add: (slug: string) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  toast: string | null;
};

const EnquiryContext = createContext<Ctx | null>(null);
const KEY = "multiplay-enquiry-v1";

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed.filter((i) => i && typeof i.slug === "string" && i.qty > 0));
      }
    } catch {
      /* storage unavailable: fall back to in-memory */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((slug: string) => {
    setItems((prev) =>
      prev.some((i) => i.slug === slug)
        ? prev.map((i) => (i.slug === slug ? { ...i, qty: Math.min(i.qty + 1, 999) } : i))
        : [...prev, { slug, qty: 1 }],
    );
    setToast("Added to your enquiry list");
  }, []);
  const remove = useCallback((slug: string) => setItems((p) => p.filter((i) => i.slug !== slug)), []);
  const setQty = useCallback(
    (slug: string, qty: number) =>
      setItems((p) => (qty < 1 ? p.filter((i) => i.slug !== slug) : p.map((i) => (i.slug === slug ? { ...i, qty: Math.min(qty, 999) } : i)))),
    [],
  );
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<Ctx>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      ready,
      has: (slug) => items.some((i) => i.slug === slug),
      add,
      remove,
      setQty,
      clear,
      toast,
    }),
    [items, ready, add, remove, setQty, clear, toast],
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}

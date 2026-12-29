"use client";

import * as React from "react";

import type { Currency } from "@/lib/config";
import { products, type Product } from "@/lib/products";

type Account = { name: string; platform: "java" | "bedrock" };

type Store = {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  cart: Product[];
  add: (id: string) => void;
  remove: (id: string) => void;
  account: Account | null;
  setAccount: (account: Account | null) => void;
  loginOpen: boolean;
  setLoginOpen: (open: boolean) => void;
};

const StoreContext = React.createContext<Store | null>(null);
const KEY = "azursmp-store";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = React.useState<Currency>("USD");
  const [ids, setIds] = React.useState<string[]>([]);
  const [account, setAccount] = React.useState<Account | null>(null);
  const [loginOpen, setLoginOpen] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
      if (saved.currency) setCurrency(saved.currency);
      if (saved.ids) setIds(saved.ids);
      if (saved.account) setAccount(saved.account);
    } catch {
      // Storage unavailable or corrupt: start fresh.
    }
    setLoaded(true);
  }, []);

  React.useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ currency, ids, account }));
    } catch {
      // Ignore: the cart still works for this visit.
    }
  }, [loaded, currency, ids, account]);

  const value: Store = {
    currency,
    setCurrency,
    cart: ids.flatMap((id) => products.find((p) => p.id === id) ?? []),
    add: (id) => setIds((current) => (current.includes(id) ? current : [...current, id])),
    remove: (id) => setIds((current) => current.filter((x) => x !== id)),
    account,
    setAccount,
    loginOpen,
    setLoginOpen,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = React.useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside <StoreProvider>");
  return store;
}

"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { categories, products, type Billing, type CategoryId } from "@/lib/products";
import { cn } from "@/lib/utils";

import { PlayerHead } from "./player-head";
import { CategoryIcon, ProductCard } from "./product-card";
import { useStore } from "./store-provider";

export function Storefront({ onSale }: { onSale: boolean }) {
  const { account, setLoginOpen } = useStore();
  const [category, setCategory] = React.useState<CategoryId>("ranks");
  const [billing, setBilling] = React.useState<Billing>("monthly");

  const shown = products.filter((p) => p.category === category && (category !== "ranks" || p.billing === billing));
  const ranks = shown.filter((p) => p.id.startsWith("rank-"));
  const extras = shown.filter((p) => !p.id.startsWith("rank-"));

  return (
    <div className="grid items-start gap-6 md:grid-cols-[325px_1fr] md:gap-11">
      <aside className="space-y-3">
        <button
          type="button"
          onClick={() => setLoginOpen(true)}
          className="flex w-full cursor-pointer items-center gap-4 rounded-xl border bg-card p-5 text-left"
        >
          <PlayerHead name={account?.name} className="size-12" />
          <span>
            <span className="block text-sm text-muted-foreground">Minecraft account</span>
            <span className="text-lg font-bold">{account?.name ?? "Connect account"}</span>
          </span>
        </button>
        <nav aria-label="Categories" className="rounded-xl border bg-card p-1.5">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-current={category === c.id}
              onClick={() => setCategory(c.id)}
              className={cn(
                "flex w-full cursor-pointer items-center gap-4 rounded-md border-l-4 border-transparent px-4 py-4 text-lg font-bold hover:bg-secondary",
                category === c.id && "border-primary bg-accent text-violet-200",
              )}
            >
              <span className="flex size-12 items-center justify-center"><CategoryIcon category={c.id} size={48} /></span>
              {c.label}
            </button>
          ))}
        </nav>
      </aside>

      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-5xl">{categories.find((c) => c.id === category)?.label}</h2>
          {category === "ranks" && (
            <div className="flex rounded-lg border bg-card p-1">
              {(["monthly", "lifetime"] as const).map((b) => (
                <Button key={b} size="lg" variant={billing === b ? "default" : "ghost"} aria-pressed={billing === b} onClick={() => setBilling(b)} className="capitalize">
                  {b}
                </Button>
              ))}
            </div>
          )}
        </div>
        {(category === "ranks" ? ranks : extras).map((p) => <ProductCard key={p.id} product={p} onSale={onSale} />)}
        {category === "ranks" && (
          <>
            {billing === "monthly" && (
              <p className="text-sm text-muted-foreground">Renews each month until cancelled. The renewal amount is confirmed at checkout.</p>
            )}
            <details>
              <summary className="cursor-pointer font-bold text-violet-200">Compare ranks</summary>
              <table className="mt-3 w-full text-left text-sm">
                <thead><tr className="border-b"><th className="py-2">Rank</th><th>Includes</th></tr></thead>
                <tbody>
                  {ranks.map((p) => <tr key={p.id} className="border-b"><td className="py-2 font-bold">{p.name}</td><td>{p.description}</td></tr>)}
                </tbody>
              </table>
            </details>
            {extras.map((p) => <ProductCard key={p.id} product={p} onSale={onSale} />)}
          </>
        )}
      </section>
    </div>
  );
}

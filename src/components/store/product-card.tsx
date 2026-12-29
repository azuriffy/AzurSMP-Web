"use client";

import { BoxIcon, GemIcon, GiftIcon, KeyRoundIcon } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { sale } from "@/lib/config";
import { formatPrice, priceUsd, type CategoryId, type Product } from "@/lib/products";

import { useStore } from "./store-provider";

export const categoryIcons = { shards: GemIcon, spawners: BoxIcon, keys: KeyRoundIcon, bundles: GiftIcon };

export function CategoryIcon({ category, size }: { category: CategoryId; size: number }) {
  if (category === "ranks") return <Image src="/logo.png" alt="" width={size} height={size} />;
  const Icon = categoryIcons[category];
  return <Icon className="text-primary" style={{ width: size * 0.75, height: size * 0.75 }} />;
}

export function ProductCard({ product, onSale }: { product: Product; onSale: boolean }) {
  const { currency, cart, add } = useStore();
  const added = cart.some((p) => p.id === product.id);
  const terms = product.billing === "monthly" ? "monthly · auto-renews" : product.billing === "lifetime" ? "lifetime" : "one-time";

  return (
    <article className="flex flex-wrap items-stretch overflow-hidden rounded-xl border bg-card">
      <div className="flex w-28 items-center justify-center bg-secondary/50 sm:w-40">
        <CategoryIcon category={product.category} size={112} />
      </div>
      <div className="min-w-44 flex-1 self-center p-5">
        <h3 className="font-display text-2xl">{product.name}</h3>
        <p className="mt-1 text-sm font-semibold text-violet-200">{product.description}</p>
      </div>
      <div className="ml-auto p-5">
        <p className="flex items-center gap-2">
          {onSale && <s className="text-muted-foreground">{formatPrice(product.usd, currency)}</s>}
          <span className="text-2xl font-extrabold text-sale">{formatPrice(priceUsd(product, onSale), currency)}</span>
          {onSale && <span className="-rotate-3 rounded bg-sale px-2 text-sm font-extrabold text-black">−{sale.percent}%</span>}
        </p>
        <p className="mb-2 text-sm text-muted-foreground">{currency} · {terms}</p>
        <div className="flex gap-1.5">
          <Button size="lg" className="w-52 max-sm:w-32" onClick={() => add(product.id)} disabled={added}>
            {added ? "In cart" : "Add to cart"}
          </Button>
          <Dialog>
            <DialogTrigger asChild><Button size="lg" variant="outline">Details</Button></DialogTrigger>
            <DialogContent>
              <DialogTitle>{product.name}</DialogTitle>
              <DialogDescription>{product.description}</DialogDescription>
              <p className="text-sm">{formatPrice(priceUsd(product, onSale), currency)} · {terms}</p>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </article>
  );
}

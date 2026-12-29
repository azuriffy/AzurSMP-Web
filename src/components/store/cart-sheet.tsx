"use client";

import { ShoppingCartIcon, Trash2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { formatPrice, priceUsd } from "@/lib/products";

import { useStore } from "./store-provider";

export function CartSheet({ onSale }: { onSale: boolean }) {
  const { cart, remove, currency, account, setLoginOpen } = useStore();
  const total = cart.reduce((sum, p) => sum + priceUsd(p, onSale), 0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="lg">
          <ShoppingCartIcon /> Cart
          <span className="rounded bg-background px-2 text-foreground">{cart.length}</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetTitle>Your cart</SheetTitle>
        <SheetDescription>{account ? `Delivering to ${account.name}` : "No Minecraft account connected"}</SheetDescription>
        <ul className="flex-1 space-y-2 overflow-y-auto">
          {cart.length === 0 && <li className="text-muted-foreground">Your cart is empty.</li>}
          {cart.map((p) => (
            <li key={p.id} className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex-1">
                <p className="font-semibold">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.billing ?? "one-time"}</p>
              </div>
              <span className="font-semibold text-sale">{formatPrice(priceUsd(p, onSale), currency)}</span>
              <Button variant="ghost" size="icon" aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)}>
                <Trash2Icon />
              </Button>
            </li>
          ))}
        </ul>
        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(total, currency)}</span>
        </div>
        {account ? (
          // TODO: create a basket with your payment provider (e.g. Tebex) and redirect to it.
          <Button size="lg" disabled>Checkout not connected yet</Button>
        ) : (
          <Button size="lg" onClick={() => setLoginOpen(true)}>Connect account</Button>
        )}
      </SheetContent>
    </Sheet>
  );
}

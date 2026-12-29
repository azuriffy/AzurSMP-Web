"use client";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { currencies, site, type Currency } from "@/lib/config";

import { CartSheet } from "./cart-sheet";
import { PlayerHead } from "./player-head";
import { useStore } from "./store-provider";

export function Header({ onSale }: { onSale: boolean }) {
  const { currency, setCurrency, account, setLoginOpen } = useStore();

  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-[1808px] flex-wrap items-center gap-2 px-4 py-4 sm:px-6">
        <Link href="/" className="mr-4 flex items-center gap-3">
          <Image src="/logo.png" alt="" width={60} height={60} priority />
          <span>
            <span className="block font-display text-2xl leading-none sm:text-3xl">
              Azur<span className="text-primary">SMP</span>
            </span>
            <span className="text-[11px] font-bold tracking-[0.2em] text-muted-foreground">SERVER STORE</span>
          </span>
        </Link>
        <nav className="flex gap-1">
          <Button asChild variant="secondary" size="lg"><Link href="/">Store</Link></Button>
          <Button asChild variant="secondary" size="lg"><Link href="/about">About</Link></Button>
          <Button asChild variant="secondary" size="lg">
            <a href={site.discordUrl} target="_blank" rel="noreferrer">Discord ↗</a>
          </Button>
        </nav>
        <div className="ml-auto flex gap-2">
          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className="h-12 cursor-pointer rounded-md border bg-secondary px-3 font-semibold"
          >
            {Object.keys(currencies).map((code) => <option key={code}>{code}</option>)}
          </select>
          <Button variant="secondary" size="lg" onClick={() => setLoginOpen(true)}>
            <PlayerHead name={account?.name} className="size-6" />
            <span className="max-sm:sr-only">{account?.name ?? "Account"}</span>
          </Button>
          <CartSheet onSale={onSale} />
        </div>
      </div>
    </header>
  );
}

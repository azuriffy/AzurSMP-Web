"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { site } from "@/lib/config";

export function Footer() {
  const [snow, setSnow] = React.useState(true);

  return (
    <footer className="mt-6 border-t bg-[#07030f]">
      {snow && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden motion-reduce:hidden">
          {Array.from({ length: 36 }, (_, i) => (
            <span
              // oxlint-disable-next-line react/no-array-index-key -- static list
              key={i}
              className="absolute -top-4 animate-snow text-white/40"
              style={{ left: `${(i * 37) % 100}%`, animationDuration: `${9 + (i % 7)}s`, animationDelay: `-${(i * 13) % 11}s`, fontSize: 8 + (i % 4) * 3 }}
            >
              ❄
            </span>
          ))}
        </div>
      )}
      <div className="mx-auto max-w-[1808px] px-6 py-6 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
          <p className="flex items-center gap-3 font-display text-lg">
            <Image src="/logo.png" alt="" width={44} height={44} /> {site.name}
          </p>
          <nav className="flex flex-wrap items-center gap-5">
            <Link href="/about">About</Link>
            <button type="button" className="cursor-pointer rounded-md border bg-card px-3 py-2" onClick={() => setSnow(!snow)}>
              Snow {snow ? "off" : "on"}
            </button>
            <a href={`mailto:${site.supportEmail}`}>Support</a>
            <a href={site.discordUrl}>Discord</a>
            <Link href="/terms">Terms</Link>
            <Link href="/refunds">Refunds</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
        <p className="mt-5 text-xs text-muted-foreground">
          Operated by {site.name}. An independent Minecraft server, unaffiliated with Mojang or Microsoft.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">Currency conversions are estimates; final totals are confirmed at checkout.</p>
      </div>
    </footer>
  );
}

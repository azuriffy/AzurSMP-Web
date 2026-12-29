import { CopyIcon } from "lucide-react";
import Image from "next/image";

import { recentPurchases, site } from "@/lib/config";

import { CopyIp } from "./copy-ip";
import { PlayerHead } from "./player-head";

export function ServerCard({ players }: { players: number | null }) {
  return (
    <section className="rounded-2xl border bg-card p-5">
      <div className="flex flex-wrap items-center gap-3">
        <Image src="/logo.png" alt="" width={48} height={48} />
        <div>
          <p className="text-xs text-muted-foreground">Minecraft Java</p>
          <p className="font-display text-xl">{site.ip}</p>
        </div>
        <div className="ml-auto flex items-center gap-4 text-sm">
          {players !== null && <span>● {players} players online</span>}
          <CopyIp className="rounded-md border bg-secondary px-4 py-2 font-bold">
            <span className="flex items-center gap-2"><CopyIcon className="size-4" /> Copy IP</span>
          </CopyIp>
        </div>
      </div>
      <h2 className="mt-5 mb-3 font-display text-xl">Recent purchases</h2>
      {recentPurchases.length === 0 ? (
        <p className="text-sm text-muted-foreground">No purchases yet. Be the first!</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {recentPurchases.map((name, i) => (
            // oxlint-disable-next-line react/no-array-index-key -- names can repeat
            <li key={i} className="flex items-center gap-3 rounded-lg border bg-secondary/50 p-2.5 text-sm font-bold">
              <PlayerHead name={name} /> {name}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

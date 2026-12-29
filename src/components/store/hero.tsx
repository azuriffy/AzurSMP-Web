import { MessageSquareTextIcon, PlayIcon } from "lucide-react";
import Image from "next/image";

import { site } from "@/lib/config";

import { CopyIp } from "./copy-ip";

const tile = "flex size-16 shrink-0 items-center justify-center rounded-xl bg-white text-violet-800 shadow-[0_4px_0_#4c1d95]";

export function Hero({ players }: { players: number | null }) {
  return (
    <section className="relative grid overflow-hidden rounded-3xl border bg-[#0a0320] md:h-[444px]">
      <div className="relative h-48 md:absolute md:inset-0 md:h-auto">
        <Image src="/banner.webp" alt="AzurSMP" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="relative grid grid-cols-1 items-center gap-4 p-6 sm:grid-cols-2 md:px-16 [text-shadow:0_2px_10px_#000]">
        <CopyIp className="flex flex-col items-center md:items-start">
          <span className="flex items-center gap-4">
            <span className="text-right">
              <span className="block font-display text-3xl lg:text-4xl">PLAY NOW</span>
              <span className="font-bold text-violet-200">Copy IP</span>
            </span>
            <span className={tile}><PlayIcon className="fill-current" /></span>
          </span>
          {players !== null && <span className="mt-2 text-sm font-bold">● {players} players online</span>}
        </CopyIp>
        <a href={site.discordUrl} target="_blank" rel="noreferrer" className="flex flex-col items-center md:items-end">
          <span className="flex items-center gap-4">
            <span className={tile}><MessageSquareTextIcon /></span>
            <span>
              <span className="block font-display text-3xl lg:text-4xl">DISCORD</span>
              <span className="font-bold text-violet-200">Join now</span>
            </span>
          </span>
          {site.discordMembers && <span className="mt-2 text-sm font-bold">{site.discordMembers}</span>}
        </a>
      </div>
    </section>
  );
}

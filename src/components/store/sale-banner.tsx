import { GiftIcon, SnowflakeIcon, SparklesIcon } from "lucide-react";

import { sale } from "@/lib/config";

function Gifts({ flip }: { flip?: boolean }) {
  return (
    <div aria-hidden className={`hidden items-end gap-3 text-primary lg:flex ${flip ? "flex-row-reverse" : ""}`}>
      <SnowflakeIcon className="size-10 self-start opacity-40" />
      <GiftIcon className="size-24 text-sale drop-shadow-[0_0_18px_currentColor]" strokeWidth={1.5} />
      <GiftIcon className="size-16 drop-shadow-[0_0_14px_currentColor]" strokeWidth={1.5} />
      <SparklesIcon className="size-8 self-center" />
    </div>
  );
}

export function SaleBanner() {
  return (
    <section className="border-b bg-[radial-gradient(ellipse_at_center,#3b1670,#12052b_70%)]">
      <div className="mx-auto flex max-w-[1808px] items-center justify-between gap-6 px-6 py-6">
        <Gifts />
        <div className="mx-auto text-center">
          <p className="text-sm font-extrabold tracking-[0.35em] text-violet-200 uppercase">{sale.title}</p>
          <p className="my-1 font-display text-4xl sm:text-6xl xl:text-7xl">
            <span className="text-sale">{sale.percent}% OFF</span> <span className="text-5xl max-sm:text-3xl">STOREWIDE</span>
          </p>
          <p className="text-sm font-bold">Through {sale.endsLabel} · No code needed</p>
        </div>
        <Gifts flip />
      </div>
    </section>
  );
}

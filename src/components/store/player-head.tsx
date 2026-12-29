import { UserRoundIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function PlayerHead({ name, className }: { name?: string; className?: string }) {
  if (!name) return <UserRoundIcon className={cn("size-6 text-primary", className)} />;
  return (
    // oxlint-disable-next-line nextjs/no-img-element -- tiny remote avatar
    <img
      src={`https://mc-heads.net/avatar/${encodeURIComponent(name)}/64`}
      alt=""
      width={32}
      height={32}
      className={cn("size-8 rounded-sm [image-rendering:pixelated]", className)}
    />
  );
}

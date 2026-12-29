import { Hero } from "@/components/store/hero";
import { ServerCard } from "@/components/store/server-card";
import { Storefront } from "@/components/store/storefront";
import { isSaleActive } from "@/lib/config";
import { getPlayersOnline } from "@/lib/server-status";

export const revalidate = 60;

export default async function Home() {
  const players = await getPlayersOnline();

  return (
    <>
      <Hero players={players} />
      <Storefront onSale={isSaleActive()} />
      <ServerCard players={players} />
    </>
  );
}

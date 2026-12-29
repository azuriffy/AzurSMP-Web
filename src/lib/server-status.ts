import { site } from "./config";

/** Live player count, or null when the server can't be reached. */
export async function getPlayersOnline(): Promise<number | null> {
  try {
    const res = await fetch(`https://api.mcsrvstat.us/3/${site.ip}`, {
      headers: { "User-Agent": `${site.name}-store` },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(3000),
    });
    const data: { online?: boolean; players?: { online?: number } } = await res.json();
    return data.online ? (data.players?.online ?? null) : null;
  } catch {
    return null;
  }
}

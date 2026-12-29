/** Everything you are likely to change lives here. */
export const site = {
  name: "AzurSMP",
  ip: "play.azursmp.net", // TODO: your real server address
  discordUrl: "https://discord.gg/your-invite", // TODO
  discordMembers: "", // e.g. "1.2K members" (hidden while empty)
  supportEmail: "support@azursmp.net", // TODO
};

export const sale = {
  title: "Christmas Sale",
  percent: 30,
  endsAt: "2026-12-31T23:59:59Z",
  endsLabel: "Dec 31",
};

export const isSaleActive = () => Date.now() <= Date.parse(sale.endsAt);

/** Display estimates only. Your payment provider sets the final total. */
export const currencies = { USD: 1, GBP: 0.75, EUR: 0.86 } as const;
export type Currency = keyof typeof currencies;

/** Add real purchases here (or load them from your store's API). */
export const recentPurchases: string[] = [];

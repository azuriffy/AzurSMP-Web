import { currencies, sale, type Currency } from "./config";

export type CategoryId = "ranks" | "shards" | "spawners" | "keys" | "bundles";
export type Billing = "monthly" | "lifetime";

export type Product = {
  id: string;
  category: CategoryId;
  name: string;
  description: string;
  usd: number;
  billing?: Billing;
};

export const categories: { id: CategoryId; label: string }[] = [
  { id: "ranks", label: "Ranks" },
  { id: "shards", label: "Shards" },
  { id: "spawners", label: "Spawners" },
  { id: "keys", label: "Crate Keys" },
  { id: "bundles", label: "Bundles" },
];

// PLACEHOLDER catalogue: replace names, prices and perks with your own.
const rank = (tier: number, billing: Billing, usd: number): Product => ({
  id: `rank-${tier}-${billing}`,
  category: "ranks",
  name: `Azur${"+".repeat(tier)}`,
  description: `+${(tier * 500).toLocaleString("en-US")} Shards in game`,
  usd,
  billing,
});

const item = (category: CategoryId, id: string, name: string, description: string, usd: number): Product => ({
  id, category, name, description, usd,
});

export const products: Product[] = [
  rank(1, "monthly", 4.99),
  rank(2, "monthly", 12.99),
  rank(3, "monthly", 19.99),
  rank(1, "lifetime", 14.99),
  rank(2, "lifetime", 34.99),
  rank(3, "lifetime", 54.99),
  { ...item("ranks", "double-shards", "2× Shards", "Double your in-game shard earnings.", 7.99), billing: "monthly" },
  item("shards", "shards-500", "500 Shards", "A starter pouch of shards.", 4.99),
  item("shards", "shards-1500", "1,500 Shards", "A stack of shards.", 12.99),
  item("shards", "shards-4000", "4,000 Shards", "A vault of shards.", 29.99),
  item("spawners", "spawner-skeleton", "Skeleton Spawner", "One skeleton spawner.", 5.99),
  item("spawners", "spawner-blaze", "Blaze Spawner", "One blaze spawner.", 8.99),
  item("keys", "key-azur-3", "3× Azur Keys", "Open the Azur crate three times.", 3.99),
  item("keys", "key-azur-10", "10× Azur Keys", "Open the Azur crate ten times.", 10.99),
  item("bundles", "bundle-starter", "Starter Bundle", "Shards and keys to get going.", 9.99),
];

export function priceUsd(product: Product, onSale: boolean) {
  return onSale ? Math.round(product.usd * (100 - sale.percent)) / 100 : product.usd;
}

export function formatPrice(usd: number, currency: Currency) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(usd * currencies[currency]);
}

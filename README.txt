AzurSMP Store — ranks layout, Details on every product, About / Terms / Privacy pages

Replace the repository's index.html and azur-assets folder with the contents of this package.

What changed:
- Ranks: list layout with Monthly/Lifetime toggle, discount badge, Add to cart + Details
- Every product (shards, spawners, keys, bundles) now has a Details button
- Details panel shows stats (when relevant), price, expandable placeholder details, and Add to cart
  Edit rank `benefits` arrays in PRODUCTS for real rank perks; other categories use generic placeholders for now
- Spawners: quantity options 16× / 32× / 64× / 128× with bulk discounts
- About is a full page; Terms & Privacy are full pages; footer cleaned up

Edit in the script:
- PRODUCTS entries (prices, homes, team, rtp, shards, benefits[])
- SALE_PERCENT (30 shows rank discount badges; 0 hides them)
- IP, DISCORD, EMAIL

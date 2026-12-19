// The list of menu items and shop products the site shows.
//
// TODAY the list is items.json in this folder. EVERYTHING IN IT IS MADE UP:
// the names, descriptions and prices are stand-ins so the ordering flow can be
// built and tested. None of it is the café's real menu.
//
// WHEN IMRAN'S API IS READY, only getItems() below changes: fetch the list
// from his link instead of returning the file. Mark the function with
// 'use cache' and a cacheLife (see node_modules/next/dist/docs/app/
// getting-started/caching.md), and refresh that cache when staff press Save in
// the admin page. That way visitors never cause a database read; the server
// only does work when the menu changes.

import mockItems from "./items.json";

// The shape agreed with the backend (docs/requirements.md, section 6).
export type Item = {
  // Never changes, so a cart saved in the browser still matches.
  id: string;
  // "menu" = made at the counter. "shop" = packaged product.
  kind: "menu" | "shop";
  name: string;
  description: string;
  // In Birr.
  price: number;
  category: string;
  // Link to the photo, or "" when there is none yet.
  photo: string;
  // Shown in the menu preview on the homepage.
  featured: boolean;
  // false hides the item without deleting it.
  available: boolean;
  // Position in the list: lower numbers come first.
  order: number;
};

export async function getItems(): Promise<Item[]> {
  const items = mockItems as Item[];
  return items
    .filter((item) => item.available)
    .sort((a, b) => a.order - b.order);
}

// Items grouped by category, keeping the order the items are in.
export function groupByCategory(items: Item[]) {
  const groups: { category: string; items: Item[] }[] = [];
  for (const item of items) {
    const group = groups.find((g) => g.category === item.category);
    if (group) group.items.push(item);
    else groups.push({ category: item.category, items: [item] });
  }
  return groups;
}

export function formatPrice(amount: number) {
  return `ETB ${amount.toLocaleString("en-US")}`;
}

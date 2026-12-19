import { getItems } from "@/ordering/items";
import ShopGrid from "./ShopGrid";

// Packaged products to take home. They go into the same order as menu items.
export default async function Shop() {
  const items = await getItems();
  const products = items.filter((item) => item.kind === "shop");

  // No products to sell: the section is left out of the page.
  if (products.length === 0) return null;

  return (
    <section id="shop" className="container section">
      <div className="section-head">
        <div className="section-head-text">
          <span className="eyebrow">Shop</span>
          <h2 className="section-title">Take the shelves home</h2>
        </div>
      </div>
      <ShopGrid products={products} />
    </section>
  );
}

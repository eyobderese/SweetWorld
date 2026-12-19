"use client";

import { useState } from "react";
import ItemCard from "@/ordering/ItemCard";
import type { Item } from "@/ordering/items";
import styles from "./Shop.module.css";

const ALL = "All";

// The product cards, with buttons to show one category at a time.
export default function ShopGrid({ products }: { products: Item[] }) {
  const [category, setCategory] = useState(ALL);
  const categories = [...new Set(products.map((p) => p.category))];
  const shown = products.filter(
    (p) => category === ALL || p.category === category,
  );

  return (
    <>
      {/* With a single category there is nothing to choose between */}
      {categories.length > 1 && (
        <div role="group" aria-label="Product categories" className={styles.categories}>
          {[ALL, ...categories].map((c) => (
            <button
              key={c}
              className="chip"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div className={styles.grid}>
        {shown.map((product) => (
          <ItemCard key={product.id} item={product} showCategory />
        ))}
      </div>
    </>
  );
}

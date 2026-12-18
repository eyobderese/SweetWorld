"use client";

import { useState } from "react";
import { CATEGORIES, PRODUCTS } from "./products";
import styles from "./Shop.module.css";

const categoryLabel = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label]),
);

export default function Shop() {
  const [category, setCategory] = useState("all");
  // Product id -> quantity. Lives only in this section until the real cart
  // and "Order on Telegram" are built (task 4).
  const [cart, setCart] = useState<Record<string, number>>({});

  const products = PRODUCTS.filter(
    (p) => category === "all" || p.category === category,
  );
  const cartCount = Object.values(cart).reduce((sum, q) => sum + q, 0);

  const addToCart = (id: string) =>
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));

  return (
    <section id="shop" className="container section">
      <div className={`section-head ${styles.head}`}>
        <div className="section-head-text">
          <span className="eyebrow">Online shop</span>
          <h2 className="section-title">Take the shelves home</h2>
        </div>
        <div aria-live="polite" className={styles.cartPill}>
          <span>
            <strong>{cartCount}</strong> {cartCount === 1 ? "item" : "items"} in
            cart
          </span>
          <a href="#shop" className="btn btn-sm btn-brand">
            Checkout
          </a>
        </div>
      </div>

      <div role="group" aria-label="Product categories" className={styles.categories}>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className="chip"
            aria-pressed={category === c.id}
            onClick={() => setCategory(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {products.map((p) => {
          const quantity = cart[p.id] ?? 0;
          return (
            <article key={p.id} className="card">
              <div className={`card-media ${styles.media}`}>
                {p.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.img} alt={p.alt ?? ""} style={p.crop} />
                ) : (
                  <span>[Product photo]</span>
                )}
                {p.lowStock && <span className={styles.lowStock}>Low stock</span>}
              </div>
              <div className={`card-body ${styles.body}`}>
                <span className={styles.category}>
                  {categoryLabel[p.category]}
                </span>
                <h3 className={`card-title ${styles.name}`}>{p.name}</h3>
                <p className={`card-text ${styles.meta}`}>{p.meta}</p>
                {p.hasGrindOption && (
                  <label className={styles.grind}>
                    Grind
                    <select>
                      <option>Whole bean</option>
                      <option>Espresso</option>
                      <option>Filter</option>
                      <option>Jebena (fine)</option>
                    </select>
                  </label>
                )}
                <div className="card-footer">
                  <span className="price">ETB [price]</span>
                  <button
                    className={`btn btn-sm ${quantity ? "btn-dark" : "btn-outline"} ${styles.add}`}
                    onClick={() => addToCart(p.id)}
                  >
                    {quantity ? `Added · ${quantity}` : "Add to cart"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import { addOne, removeOne, useCart } from "./cartStore";
import styles from "./AddToOrder.module.css";

// The button on every item card. Before the item is in the order it reads
// "Add to order"; after that it turns into − 2 + so the amount can be changed
// without opening the cart.
export default function AddToOrder({ id, name }: { id: string; name: string }) {
  const quantity = useCart()[id] ?? 0;

  if (quantity === 0) {
    return (
      <button
        className={`btn btn-sm btn-outline ${styles.add}`}
        aria-label={`Add ${name} to order`}
        onClick={() => addOne(id)}
      >
        Add to order
      </button>
    );
  }

  return (
    <div role="group" aria-label={`${name} in your order`} className={styles.stepper}>
      <button aria-label={`Remove one ${name}`} onClick={() => removeOne(id)}>
        −
      </button>
      <span aria-live="polite">{quantity}</span>
      <button aria-label={`Add one more ${name}`} onClick={() => addOne(id)}>
        +
      </button>
    </div>
  );
}

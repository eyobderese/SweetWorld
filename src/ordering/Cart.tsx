"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import { telegramLink } from "@/content/site";
import { addOne, clearCart, removeOne, setQuantity, useCart } from "./cartStore";
import { formatPrice, type Item } from "./items";
import {
  buildOrderMessage,
  orderTotal,
  type OrderDetails,
  type OrderLine,
} from "./orderMessage";
import styles from "./Cart.module.css";

// The floating "Your order" button and the panel it opens.
//
// In the panel the customer changes quantities, removes items, sees the
// total and presses "Order on Telegram". That opens the café's Telegram chat
// with the order typed in; the customer presses Send there. Nothing is paid
// or stored on our side.
export default function Cart({ items }: { items: Item[] }) {
  const cart = useCart();
  const dialog = useRef<HTMLDialogElement>(null);

  const [method, setMethod] = useState<OrderDetails["method"]>("pickup");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  // "sent": Telegram was opened. "preview": no Telegram username is set yet,
  // so we show the message instead of opening Telegram.
  const [stage, setStage] = useState<"editing" | "sent" | "preview">("editing");
  const [message, setMessage] = useState("");

  // Items that are no longer on the menu are left out of the order.
  const lines: OrderLine[] = items
    .filter((item) => cart[item.id])
    .map((item) => ({ item, quantity: cart[item.id] }));
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  const open = () => {
    setStage("editing");
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  // A click on the dark area around the panel closes it.
  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialog.current) close();
  };

  const order = (event: FormEvent) => {
    event.preventDefault();
    const text = buildOrderMessage(lines, { method, address, note });
    const link = telegramLink(text);
    setMessage(text);
    if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
      setStage("sent");
    } else {
      setStage("preview");
    }
  };

  const startNewOrder = () => {
    clearCart();
    setNote("");
    setStage("editing");
    close();
  };

  return (
    <>
      <button className={styles.fab} onClick={open} aria-haspopup="dialog">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 8h14l-1.2 11.200a2 2 0 01-2 1.800H8.200a2 2 0 01-2-1.800L5 8z" />
          <path d="M9 8V6.500a3 3 0 016 0V8" />
        </svg>
        <span>Your order</span>
        {count > 0 && (
          <span className={styles.count}>
            {count}
            <span className={styles.srOnly}>
              {count === 1 ? " item" : " items"}
            </span>
          </span>
        )}
      </button>

      <dialog
        ref={dialog}
        className={styles.panel}
        aria-labelledby="cart-title"
        onClick={closeOnBackdrop}
      >
        <div className={styles.inner}>
          <header className={styles.head}>
            <h2 id="cart-title">Your order</h2>
            <button className="icon-btn" aria-label="Close" onClick={close}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          {lines.length === 0 ? (
            <div className={styles.empty}>
              <p>Nothing here yet. Add something from the menu or the shop.</p>
              <Link href="/menu" className="btn btn-dark" onClick={close}>
                See the menu
              </Link>
            </div>
          ) : stage === "sent" ? (
            <div className={styles.done}>
              <h3>Telegram is open with your order</h3>
              <p>
                Press <strong>Send</strong> in Telegram to place it. The café
                replies there to confirm.
              </p>
              <button className="btn btn-dark" onClick={startNewOrder}>
                Done, clear my order
              </button>
              <button className="btn btn-outline" onClick={() => setStage("editing")}>
                Change my order
              </button>
            </div>
          ) : stage === "preview" ? (
            <div className={styles.done}>
              <p className={styles.pending}>
                [The café&apos;s Telegram username is not set yet. Add it in
                src/content/site.ts and this button opens their chat with the
                message below typed in.]
              </p>
              <pre className={styles.message}>{message}</pre>
              <button className="btn btn-outline" onClick={() => setStage("editing")}>
                Back to my order
              </button>
            </div>
          ) : (
            <form onSubmit={order} className={styles.form}>
              <ul className={styles.lines}>
                {lines.map(({ item, quantity }) => (
                  <li key={item.id}>
                    <div className={styles.lineText}>
                      <strong>{item.name}</strong>
                      <span>{formatPrice(item.price)} each</span>
                    </div>
                    <div role="group" aria-label={`Amount of ${item.name}`} className={styles.stepper}>
                      <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => removeOne(item.id)}>
                        −
                      </button>
                      <span aria-live="polite">{quantity}</span>
                      <button type="button" aria-label={`Add one more ${item.name}`} onClick={() => addOne(item.id)}>
                        +
                      </button>
                    </div>
                    <span className={styles.lineTotal}>
                      {formatPrice(item.price * quantity)}
                    </span>
                    <button
                      type="button"
                      className={styles.remove}
                      onClick={() => setQuantity(item.id, 0)}
                    >
                      Remove<span className={styles.srOnly}> {item.name}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <fieldset className={styles.method}>
                <legend>How do you want it?</legend>
                <label>
                  <input
                    type="radio"
                    name="method"
                    checked={method === "pickup"}
                    onChange={() => setMethod("pickup")}
                  />
                  Pickup at the café
                </label>
                <label>
                  <input
                    type="radio"
                    name="method"
                    checked={method === "delivery"}
                    onChange={() => setMethod("delivery")}
                  />
                  Delivery
                </label>
              </fieldset>

              {method === "delivery" && (
                <label className={styles.field}>
                  Where should we deliver?
                  <input
                    type="text"
                    required
                    placeholder="Area, building, any landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </label>
              )}

              <label className={styles.field}>
                Note for the café (optional)
                <input
                  type="text"
                  placeholder="For example: less sugar"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>

              <div className={styles.total}>
                <span>Total</span>
                <strong>{formatPrice(orderTotal(lines))}</strong>
              </div>

              <button type="submit" className={`btn btn-brand ${styles.order}`}>
                Order on Telegram
              </button>
              <p className={styles.hint}>
                Telegram opens with your order typed in. Press Send there. You
                pay the café, not on this website.
              </p>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}

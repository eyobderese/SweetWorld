"use client";

// The cart: which items the customer picked and how many of each.
//
// It lives in the browser only (localStorage), so it survives a reload and is
// shared between the homepage and the menu page. There is no backend.

import { useSyncExternalStore } from "react";

// Item id -> quantity.
export type Cart = Record<string, number>;

const STORAGE_KEY = "sweet-world-cart";
const EMPTY: Cart = {};

let cart: Cart = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read(): Cart {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    const clean: Cart = {};
    for (const [id, quantity] of Object.entries(saved ?? {})) {
      if (typeof quantity === "number" && quantity > 0) {
        clean[id] = Math.floor(quantity);
      }
    }
    return clean;
  } catch {
    // Private browsing or a damaged value: start with an empty cart.
    return EMPTY;
  }
}

function write(next: Cart) {
  cart = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage is full or blocked. The cart still works until the tab closes.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep two open tabs of the site in step with each other.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    cart = read();
    listeners.forEach((l) => l());
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  if (!loaded) {
    cart = read();
    loaded = true;
  }
  return cart;
}

// The page is first drawn on the server, where there is no cart yet.
const getServerSnapshot = () => EMPTY;

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

// Largest quantity of one item in a single order.
export const MAX_QUANTITY = 50;

export function setQuantity(id: string, quantity: number) {
  const next = { ...getSnapshot() };
  if (quantity <= 0) delete next[id];
  else next[id] = Math.min(quantity, MAX_QUANTITY);
  write(next);
}

export function addOne(id: string) {
  setQuantity(id, (getSnapshot()[id] ?? 0) + 1);
}

export function removeOne(id: string) {
  setQuantity(id, (getSnapshot()[id] ?? 0) - 1);
}

export function clearCart() {
  write({});
}

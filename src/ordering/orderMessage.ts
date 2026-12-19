// Builds the message that is typed into the café's Telegram chat.

import { site } from "@/content/site";
import { formatPrice, type Item } from "./items";

export type OrderLine = { item: Item; quantity: number };

export type OrderDetails = {
  method: "pickup" | "delivery";
  // Where to deliver. Only used when method is "delivery".
  address: string;
  note: string;
};

export function orderTotal(lines: OrderLine[]) {
  return lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
}

export function buildOrderMessage(lines: OrderLine[], details: OrderDetails) {
  const rows = lines.map(({ item, quantity }) =>
    quantity === 1
      ? `1 x ${item.name} — ${formatPrice(item.price)}`
      : `${quantity} x ${item.name} — ${formatPrice(item.price * quantity)}`,
  );

  const parts = [
    `New order from the ${site.name} website`,
    "",
    ...rows,
    "",
    `Total: ${formatPrice(orderTotal(lines))}`,
    details.method === "delivery"
      ? `Delivery to: ${details.address.trim()}`
      : "Pickup at the café",
  ];
  if (details.note.trim()) parts.push(`Note: ${details.note.trim()}`);

  // How customers pay is still an open question for the client. Until it is
  // answered the message asks the café to say.
  parts.push("", "Please confirm my order and how to pay.");

  return parts.join("\n");
}

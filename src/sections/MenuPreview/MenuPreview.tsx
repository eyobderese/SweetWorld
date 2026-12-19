import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import ItemCard from "@/ordering/ItemCard";
import { getItems } from "@/ordering/items";
import styles from "./MenuPreview.module.css";

// The featured menu items, in menu order, so chocolate drinks come first.
// Which items are featured is set on each item (see src/ordering/items.ts).
const SHOWN = 4;

export default async function MenuPreview() {
  const items = await getItems();
  const featured = items
    .filter((item) => item.kind === "menu" && item.featured)
    .slice(0, SHOWN);

  return (
    <section id="menu" className="container section">
      <div className="section-head">
        <div className="section-head-text">
          <span className="eyebrow">From the counter</span>
          <h2 className="section-title">What people come back for</h2>
        </div>
        <Link href="/menu" className="text-link">
          See the full menu
          <ArrowRightIcon />
        </Link>
      </div>

      <div className={styles.grid}>
        {featured.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

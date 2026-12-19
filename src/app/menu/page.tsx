// The full menu page: every menu item, grouped by category.

import type { Metadata } from "next";
import AnnouncementBar from "@/sections/AnnouncementBar/AnnouncementBar";
import Header from "@/sections/Header/Header";
import Footer from "@/sections/Footer/Footer";
import Cart from "@/ordering/Cart";
import ItemCard from "@/ordering/ItemCard";
import { getItems, groupByCategory } from "@/ordering/items";
import styles from "./menu.module.css";

export const metadata: Metadata = {
  title: "Menu | Sweet World",
  description:
    "The full Sweet World menu: chocolate drinks, coffee, cakes and pastries.",
};

// "Chocolate drinks" -> "chocolate-drinks", used to jump to a category.
const slug = (category: string) =>
  category.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default async function MenuPage() {
  const items = await getItems();
  const groups = groupByCategory(items.filter((item) => item.kind === "menu"));

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="container section">
        <div className={`section-head-text ${styles.head}`}>
          <span className="eyebrow">From the counter</span>
          <h1 className="section-title">The menu</h1>
          <p className="lead">
            Add what you like to your order, then send it to us on Telegram.
          </p>
        </div>

        {groups.length > 1 && (
          <nav aria-label="Menu categories" className={styles.categories}>
            {groups.map((group) => (
              <a
                key={group.category}
                href={`#${slug(group.category)}`}
                className={`chip ${styles.chip}`}
              >
                {group.category}
              </a>
            ))}
          </nav>
        )}

        {groups.map((group) => (
          <section
            key={group.category}
            id={slug(group.category)}
            className={styles.group}
          >
            <h2 className={styles.groupTitle}>{group.category}</h2>
            <div className={styles.grid}>
              {group.items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
      <Cart items={items} />
    </>
  );
}

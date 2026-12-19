import AddToOrder from "./AddToOrder";
import { formatPrice, type Item } from "./items";
import styles from "./ItemCard.module.css";

// One menu item or shop product: photo, name, description, price and the
// "Add to order" button. Used by the menu preview, the shop and the menu page.
export default function ItemCard({
  item,
  showCategory = false,
}: {
  item: Item;
  showCategory?: boolean;
}) {
  return (
    <article className="card">
      <div className="card-media">
        {item.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.photo} alt="" loading="lazy" className={styles.photo} />
        ) : (
          <div className={`placeholder-box ${styles.noPhoto}`}>[Photo]</div>
        )}
      </div>
      <div className="card-body">
        {showCategory && <span className={styles.category}>{item.category}</span>}
        <h3 className="card-title">{item.name}</h3>
        <p className="card-text">{item.description}</p>
        <div className="card-footer">
          <span className="price">{formatPrice(item.price)}</span>
          <AddToOrder id={item.id} name={item.name} />
        </div>
      </div>
    </article>
  );
}

import { ArrowRightIcon } from "@/components/icons";
import styles from "./MenuPreview.module.css";

type Badge = { label: string; tone: "dark" | "gold" | "light" };

type FeaturedItem = {
  name: string;
  description: string;
  notes: string;
  img: string;
  alt: string;
  // The photo is a crop of a larger picture
  crop: { width: string; left: string; top: string };
  badge?: Badge;
};

const FEATURED: FeaturedItem[] = [
  {
    name: "House hot chocolate",
    description:
      "Melted single-origin dark chocolate, steamed milk, nothing powdered.",
    notes: "Rich · Cocoa · Velvet",
    img: "/img/booth.jpg",
    alt: "Cups and pastries on a café table",
    crop: { width: "300%", left: "-104.5%", top: "-69.5%" },
    badge: { label: "Signature", tone: "dark" },
  },
  {
    name: "Macchiato",
    description:
      "The Addis classic. Ethiopian espresso marked with warm milk foam.",
    notes: "[Origin] · [notes]",
    img: "/img/counter.jpg",
    alt: "Espresso machine behind the marble counter",
    crop: { width: "340%", left: "-121.7%", top: "-72%" },
  },
  {
    name: "Artisan chocolate bar",
    description:
      "Single-origin bar, broken at the counter or wrapped to take home.",
    notes: "[Cacao %] · [origin]",
    img: "/img/pastries.jpg",
    alt: "Sweet World artisan chocolate bar on a marble counter",
    crop: { width: "220%", left: "-40.2%", top: "-24.3%" },
    badge: { label: "New", tone: "gold" },
  },
  {
    name: "Chocolate spread toast",
    description:
      "Warm bread, a thick layer of our own spread. [Seasonal topping].",
    notes: "Sweet · Warm",
    img: "/img/shelves.jpg",
    alt: "Jars of chocolate spread on a lit shelf",
    crop: { width: "420%", left: "-212.5%", top: "-86.3%" },
    badge: { label: "Seasonal", tone: "light" },
  },
];

export default function MenuPreview() {
  return (
    <section id="menu" className="container section">
      <div className="section-head">
        <div className="section-head-text">
          <span className="eyebrow">From the counter</span>
          <h2 className="section-title">What people come back for</h2>
        </div>
        <a href="#menu" className="text-link">
          See the full menu
          <ArrowRightIcon />
        </a>
      </div>

      <div className={styles.grid}>
        {FEATURED.map((item) => (
          <article key={item.name} className="card">
            <div className="card-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.img} alt={item.alt} style={item.crop} />
              {item.badge && (
                <span className={`badge badge-${item.badge.tone}`}>
                  {item.badge.label}
                </span>
              )}
            </div>
            <div className="card-body">
              <h3 className="card-title">{item.name}</h3>
              <p className="card-text">{item.description}</p>
              <div className="card-footer">
                <span className="price">ETB [price]</span>
                <span className={styles.notes}>{item.notes}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

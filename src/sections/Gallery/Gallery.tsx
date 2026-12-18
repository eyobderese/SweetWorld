import { ArrowRightIcon } from "@/components/icons";
import styles from "./Gallery.module.css";

type Photo = {
  src: string;
  alt: string;
  caption: string;
  position?: string;
  shape?: "wide" | "arch";
};

const PHOTOS: Photo[] = [
  {
    src: "/img/booth.jpg",
    alt: "Tan leather booth seating with plants and a marble counter",
    caption: "The booth",
    shape: "wide",
  },
  {
    src: "/img/shelves.jpg",
    alt: "Backlit shelves stocked with chocolate products",
    caption: "The shelves",
    position: "78% 50%",
    shape: "arch",
  },
  {
    src: "/img/counter.jpg",
    alt: "Hexagonal ceiling lights above the counter",
    caption: "The counter",
    position: "40% 20%",
  },
  {
    src: "/img/pastries.jpg",
    alt: "Chocolate pieces and coffee beans",
    caption: "Cacao and coffee",
    position: "62% 80%",
  },
  {
    src: "/img/counter.jpg",
    alt: "Café storefront lit up in the evening",
    caption: "Evenings at Flamingo",
    position: "60% 50%",
  },
];

export default function Gallery() {
  return (
    <section id="experience" className="container section">
      <div className={`section-head-text ${styles.head}`}>
        <span className="eyebrow">Inside the café</span>
        <h2 className="section-title">
          Warm light, leather booths, a marble counter
        </h2>
        <p className="lead">Come for ten minutes or stay the afternoon.</p>
      </div>

      <div className={styles.photos}>
        {PHOTOS.map((photo) => (
          <figure
            key={photo.caption}
            className={`${styles.photo} ${photo.shape ? styles[photo.shape] : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.alt}
              style={{ objectPosition: photo.position }}
            />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      <a href="#experience" className={`text-link ${styles.more}`}>
        Open the gallery
        <ArrowRightIcon />
      </a>
    </section>
  );
}

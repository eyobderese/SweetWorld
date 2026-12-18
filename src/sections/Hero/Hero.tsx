"use client";

import { useState } from "react";
import styles from "./Hero.module.css";

const SLIDES = [
  {
    kicker: "Artisan chocolate and coffee · Addis Ababa",
    title: "Chocolate made slowly. Coffee poured warm.",
    body: "A bright corner at Flamingo for single-origin chocolate, Ethiopian espresso and an unhurried hour.",
    img: "/img/counter.jpg",
    alt: "Marble counter under hexagonal lights with arched, backlit shelves",
    position: "45% 50%",
  },
  {
    kicker: "New on the shelf",
    title: "Single-origin bars, wrapped by hand.",
    body: "Our artisan chocolate bars are in. Taste them at the counter or order a box for home.",
    img: "/img/pastries.jpg",
    alt: "Artisan chocolate bar beside coffee beans",
    position: "40% 50%",
  },
  {
    kicker: "Visit us",
    title: "The lights are on at Flamingo.",
    body: "Glass on two sides, booths inside, parking out front. Come by after work.",
    img: "/img/counter.jpg",
    alt: "Café storefront glowing at dusk",
    position: "62% 50%",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const count = SLIDES.length;

  return (
    <section id="top" className={`container ${styles.hero}`}>
      <div className={styles.text}>
        <span className="eyebrow">{slide.kicker}</span>
        <h1 className={styles.title}>{slide.title}</h1>
        <p className={styles.body}>{slide.body}</p>
        <div className={styles.buttons}>
          <a href="#menu" className="btn btn-dark">
            View menu
          </a>
          <a href="#shop" className="btn btn-outline">
            Shop chocolate &amp; coffee
          </a>
        </div>

        <div className={styles.controls}>
          <button
            className="icon-btn icon-btn-outline"
            aria-label="Previous slide"
            onClick={() => setIndex((index + count - 1) % count)}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <div className={styles.dots}>
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                className={styles.dot}
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              >
                <span />
              </button>
            ))}
          </div>
          <button
            className="icon-btn icon-btn-outline"
            aria-label="Next slide"
            onClick={() => setIndex((index + 1) % count)}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.frameWrap}>
        <div className={styles.frame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.img}
            alt={slide.alt}
            style={{ objectPosition: slide.position }}
          />
        </div>
      </div>
    </section>
  );
}

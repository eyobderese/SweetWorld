"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { heroPhotos, site } from "@/content/site";
import styles from "./Hero.module.css";

// How long each photo stays before the next one fades in.
const SLIDE_MS = 6000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  // `stopped` is the visitor pressing pause; `resting` is the mouse or
  // keyboard focus being on the hero, which holds the photo while they read.
  const [stopped, setStopped] = useState(false);
  const [resting, setResting] = useState(false);
  const count = heroPhotos.length;

  useEffect(() => {
    if (stopped || resting || count < 2) return;
    // Visitors who asked their device for less motion get a still photo.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => clearInterval(timer);
  }, [stopped, resting, count]);

  return (
    <section
      id="top"
      className={styles.hero}
      onMouseEnter={() => setResting(true)}
      onMouseLeave={() => setResting(false)}
      onFocus={() => setResting(true)}
      onBlur={() => setResting(false)}
    >
      {heroPhotos.map((photo, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={photo.src}
          src={photo.src}
          alt={i === index ? photo.alt : ""}
          aria-hidden={i !== index}
          className={styles.photo}
          data-active={i === index}
          style={{ objectPosition: photo.position }}
        />
      ))}
      <div aria-hidden="true" className={styles.shade} />

      <div className={`container ${styles.content}`}>
        <span className={styles.tagline}>{site.tagline}</span>
        <h1 className={styles.title}>{site.name}</h1>
        <p className={styles.motto}>{site.motto}</p>
        <div className={styles.buttons}>
          <Link href="/menu" className="btn btn-brand">
            View menu
          </Link>
          <a href="#shop" className="btn btn-outline">
            Shop chocolate &amp; coffee
          </a>
        </div>

        {count > 1 && (
          <div className={styles.controls}>
            <button
              className={styles.pause}
              aria-label={stopped ? "Play photo slideshow" : "Pause photo slideshow"}
              onClick={() => setStopped(!stopped)}
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                {stopped ? (
                  <path d="M8 5l12 7-12 7V5z" />
                ) : (
                  <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
                )}
              </svg>
            </button>
            <div className={styles.dots}>
              {heroPhotos.map((photo, i) => (
                <button
                  key={photo.src}
                  className={styles.dot}
                  aria-label={`Show photo ${i + 1} of ${count}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

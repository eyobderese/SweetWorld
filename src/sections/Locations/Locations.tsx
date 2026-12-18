"use client";

import { useState } from "react";
import { PinIcon } from "@/components/icons";
import styles from "./Locations.module.css";

const FILTERS = [
  { id: "all", label: "All branches" },
  { id: "open", label: "Open now" },
];

const HOURS = [
  { days: "Monday to Friday", hours: "[open] – [close]" },
  { days: "Saturday", hours: "[open] – [close]" },
  { days: "Sunday", hours: "[open] – [close]" },
  { days: "Public holidays", hours: "[holiday hours]" },
];

export default function Locations() {
  const [filter, setFilter] = useState("all");

  return (
    <section id="locations" className={styles.locations}>
      <div className="container section">
        <div className="section-head">
          <div className="section-head-text">
            <span className="eyebrow">Locations and hours</span>
            <h2 className="section-title">Find us in Addis Ababa</h2>
          </div>
          <div role="group" aria-label="Filter branches" className={styles.filters}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                className="chip"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {/* Branch card */}
          <article className={styles.branch}>
            <div className={styles.branchPhoto}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/counter.jpg" alt="Flamingo branch storefront at dusk" />
              <span className={styles.openBadge}>
                <span aria-hidden="true" className={styles.openDot} />
                Open now · closes [time]
              </span>
            </div>
            <div className={styles.branchBody}>
              <div className={styles.branchTitle}>
                <h3>Flamingo</h3>
                <span>4.3 rating · 12 reviews</span>
              </div>
              <div className={styles.details}>
                <div>
                  <PinIcon />
                  <span>[Street address], Flamingo, Addis Ababa</span>
                </div>
                <div>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A4016" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                  </svg>
                  <span>[Phone number]</span>
                </div>
              </div>
              <div className={styles.branchActions}>
                <a
                  href="https://www.google.com/maps?q=9.0091962,38.7639797"
                  className="btn btn-sm btn-dark"
                >
                  Get directions
                </a>
                <a href="#contact" className="btn btn-sm btn-outline">
                  Call
                </a>
                <a href="#menu" className={styles.branchMenu}>
                  Branch menu
                </a>
              </div>
            </div>
          </article>

          {/* Opening hours and map */}
          <div className={styles.hours}>
            <h3>Opening hours</h3>
            <table>
              <tbody>
                {HOURS.map((row) => (
                  <tr key={row.days}>
                    <th scope="row">{row.days}</th>
                    <td>{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={`placeholder-box ${styles.map}`}>
              <PinIcon size={26} />
              <span>[Map embed]</span>
              <span>9.0092° N, 38.7640° E</span>
            </div>
          </div>

          {/* Placeholder for a second branch */}
          {filter === "all" && (
            <div className={styles.nextBranch}>
              <h3>[Next branch]</h3>
              <p>
                Each branch gets the same card: photo, address, hours, phone,
                directions and its own menu.
              </p>
              <a href="#contact" className="text-link">
                Tell us where to open next
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

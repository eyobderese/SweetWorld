"use client";

import { useState, type FormEvent } from "react";
import { LogoMark } from "@/components/icons";
import styles from "./Newsletter.module.css";

const SOCIALS = [
  {
    label: "Instagram",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.500" />
        <circle cx="12" cy="12" r="3.500" />
        <path d="M16.500 7.500h.01" />
      </>
    ),
  },
  {
    label: "Facebook",
    icon: <path d="M14 8.500V7a2 2 0 012-2h1.500M14 20v-8m-3 0h6" />,
  },
  {
    label: "Telegram",
    icon: <path d="M20 5L3.500 11.500l5 2 2 5.500 3-4 4.500 3L20 5z" />,
  },
  {
    label: "TikTok",
    icon: (
      <path d="M13 4v10.500a3.500 3.500 0 11-3.500-3.500M13 4c.500 2.500 2.500 4.500 5 4.500" />
    ),
  },
];

export default function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <section id="newsletter" className="container section">
      <div className={styles.panel}>
        <LogoMark />
        <h2 className={styles.title}>First to know, first to taste</h2>
        <p className={styles.text}>
          New bars, seasonal drinks, tasting evenings. One short email when
          there is news. [First-order offer] when you join.
        </p>

        {subscribed ? (
          <p role="status" className={styles.success}>
            You are on the list. Check your inbox.
          </p>
        ) : (
          <form onSubmit={subscribe} className={styles.form}>
            <label>
              Email address
              <input type="email" required placeholder="you@example.com" />
            </label>
            <button type="submit" className="btn btn-dark">
              Subscribe
            </button>
          </form>
        )}

        <div className={styles.socials}>
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href="#newsletter"
              aria-label={social.label}
              className="icon-btn icon-btn-outline"
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {social.icon}
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

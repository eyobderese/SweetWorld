"use client";

import { useState, type FormEvent } from "react";
import SocialLinks from "@/components/SocialLinks";
import { site, telegramLink } from "@/content/site";
import styles from "./Contact.module.css";

// Contact Us. There is no backend: the form opens the café's Telegram chat
// with the visitor's message already typed, and they press Send there.
export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [notReady, setNotReady] = useState(false);

  const send = (event: FormEvent) => {
    event.preventDefault();
    const link = telegramLink(
      `Hello ${site.name}, this is ${name.trim()}.\n\n${message.trim()}`,
    );
    if (!link) {
      setNotReady(true);
      return;
    }
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="container section">
      <div className={styles.panel}>
        <div className={styles.intro}>
          <span className="eyebrow">Contact us</span>
          <h2 className="section-title">Say hello</h2>
          <p className="lead">
            A question, a large order or a table for a group? Message us on
            Telegram or call the café.
          </p>

          <ul className={styles.ways}>
            <li>
              <span className={styles.wayIcon}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 5L3.5 11.5l5 2 2 5.5 3-4 4.5 3L20 5z" />
                </svg>
              </span>
              <div>
                <span className={styles.wayLabel}>Telegram</span>
                {site.telegram ? (
                  <a href={telegramLink()} target="_blank" rel="noopener noreferrer">
                    @{site.telegram}
                  </a>
                ) : (
                  <span>[Telegram username]</span>
                )}
              </div>
            </li>
            <li>
              <span className={styles.wayIcon}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                </svg>
              </span>
              <div>
                <span className={styles.wayLabel}>Phone</span>
                {site.phone ? (
                  <a href={`tel:${site.phone}`}>{site.phone}</a>
                ) : (
                  <span>[Phone number]</span>
                )}
              </div>
            </li>
          </ul>

          <SocialLinks />
        </div>

        <form onSubmit={send} className={styles.form}>
          <label>
            Your name
            <input
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Message
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <button type="submit" className="btn btn-dark">
            Send on Telegram
          </button>
          <p className={styles.note}>
            Telegram opens with your message typed in. Press Send there.
          </p>
          {notReady && (
            <p role="status" className={styles.pending}>
              [The café&apos;s Telegram username is not set yet. Add it in
              src/content/site.ts and this button opens their chat.]
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

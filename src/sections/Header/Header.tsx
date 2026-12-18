"use client";

import { useState } from "react";
import { LogoMark } from "@/components/icons";
import styles from "./Header.module.css";

const LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#shop", label: "Shop" },
  { href: "#story", label: "Our story" },
  { href: "#locations", label: "Locations" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" aria-label="Sweet World home" className={styles.logo}>
          <LogoMark />
          <span className={styles.wordmark}>
            SWEET <span>WORLD</span>
          </span>
        </a>

        {/* Laptop navigation */}
        <nav aria-label="Main" className={styles.nav}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button aria-label="Search" className="icon-btn">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </button>
          <button aria-label="Account" className="icon-btn">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 3.600-7 8-7s8 3 8 7" />
            </svg>
          </button>
          <a href="#locations" className={`btn btn-sm btn-brand ${styles.visit}`}>
            Visit us
          </a>
        </div>

        {/* Phone: menu button */}
        <button
          className={`icon-btn ${styles.menuButton}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Phone: menu panel */}
      {menuOpen && (
        <nav aria-label="Main" className={styles.panel}>
          <label className={styles.search}>
            Search
            <input type="search" placeholder="Chocolate, coffee, gifts" />
          </label>
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.panelLink}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <div className={styles.panelButtons}>
            <a href="#locations" className="btn btn-brand" onClick={closeMenu}>
              Visit us
            </a>
            <a href="#contact" className="btn btn-outline" onClick={closeMenu}>
              Account
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

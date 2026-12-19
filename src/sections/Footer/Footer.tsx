import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import { branches, site, telegramLink } from "@/content/site";
import styles from "./Footer.module.css";

// Every link here goes to a page or a homepage section that exists.
const LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/#shop", label: "Shop" },
  { href: "/#story", label: "Our story" },
  { href: "/#experience", label: "Gallery" },
  { href: "/#locations", label: "Locations and hours" },
  { href: "/#contact", label: "Contact" },
];

export default function Footer() {
  const branch = branches[0];
  const phone = branch.phone || site.phone;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.columns}>
          <div className={styles.about}>
            <span className={styles.wordmark}>
              SWEET <span>WORLD</span>
            </span>
            <p>Artisan chocolate and coffee. Flamingo, Addis Ababa.</p>
            <SocialLinks className={styles.socials} />
          </div>

          <nav aria-label="Footer" className={styles.column}>
            <h3>Explore</h3>
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.column}>
            <h3>Visit</h3>
            <p>{branch.address}</p>
            <p>Open today · {site.hoursToday}</p>
          </div>

          <div className={styles.column}>
            <h3>Contact</h3>
            {phone ? <a href={`tel:${phone}`}>{phone}</a> : <p>[Phone number]</p>}
            {site.telegram ? (
              <a href={telegramLink()} target="_blank" rel="noopener noreferrer">
                Telegram: @{site.telegram}
              </a>
            ) : (
              <p>[Telegram username]</p>
            )}
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2026 Sweet World. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

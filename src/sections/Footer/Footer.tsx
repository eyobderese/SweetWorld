import styles from "./Footer.module.css";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "#shop", label: "Chocolate bars" },
      { href: "#shop", label: "Spreads and jars" },
      { href: "#shop", label: "Coffee beans" },
      { href: "#shop", label: "Gifts" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "#contact", label: "Delivery and shipping" },
      { href: "#contact", label: "Returns" },
      { href: "#contact", label: "Track an order" },
      { href: "#contact", label: "FAQ" },
    ],
  },
  {
    title: "Café",
    links: [
      { href: "#menu", label: "Menu" },
      { href: "#story", label: "Our story" },
      { href: "#locations", label: "Locations and hours" },
      { href: "#experience", label: "Gallery" },
      { href: "#contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.columns}>
          <div className={styles.about}>
            <span className={styles.wordmark}>
              SWEET <span>WORLD</span>
            </span>
            <p>Artisan chocolate and coffee. Flamingo, Addis Ababa.</p>
            <p>
              [Street address]
              <br />
              [Phone number]
              <br />
              [Email address]
            </p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className={styles.column}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          ))}
        </div>

        <div className={styles.bottom}>
          <span>© 2026 Sweet World. All rights reserved.</span>
          <div className={styles.legal}>
            <a href="#contact">Privacy</a>
            <a href="#contact">Terms</a>
            <a href="#contact">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import styles from "./AnnouncementBar.module.css";

export default function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      <span>Open today · [opening hours]</span>
      <span aria-hidden="true" className={styles.dot} />
      <span>New: single-origin artisan chocolate bars</span>
      <a href="#shop" className={styles.link}>
        Shop now
      </a>
    </div>
  );
}

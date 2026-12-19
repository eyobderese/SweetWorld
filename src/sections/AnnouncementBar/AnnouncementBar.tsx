import { site } from "@/content/site";
import styles from "./AnnouncementBar.module.css";

export default function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      <span>Open today · {site.hoursToday}</span>
      <span aria-hidden="true" className={styles.dot} />
      <a href="#locations" className={styles.link}>
        Find us
      </a>
    </div>
  );
}

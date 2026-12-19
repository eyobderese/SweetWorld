import { PinIcon } from "@/components/icons";
import { branches, site } from "@/content/site";
import styles from "./InfoStrip.module.css";

// Only facts we can confirm go here. The rating and review count from the
// design were removed because we have no source for them.
export default function InfoStrip() {
  const branchLabel =
    branches.length === 1
      ? `${branches[0].name} branch, Addis Ababa`
      : `${branches.length} branches in Addis Ababa`;

  return (
    <div className={styles.strip}>
      <div className={`container ${styles.row}`}>
        <div className={styles.fact}>
          <PinIcon />
          <span>{branchLabel}</span>
        </div>
        <div className={styles.fact}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A4016" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <span>Open daily · {site.hoursToday}</span>
        </div>
        <div className={styles.fact}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A4016" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
            <circle cx="7" cy="18" r="1.8" />
            <circle cx="17" cy="18" r="1.8" />
          </svg>
          <span>Delivery in Addis Ababa · {site.delivery}</span>
        </div>
      </div>
    </div>
  );
}

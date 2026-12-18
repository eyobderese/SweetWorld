import { PinIcon } from "@/components/icons";
import styles from "./InfoStrip.module.css";

export default function InfoStrip() {
  return (
    <div className={styles.strip}>
      <div className={`container ${styles.row}`}>
        <div className={styles.fact}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="#E9B44C" stroke="#B9862A" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M12 3l2.700 5.600 6.100.800-4.500 4.300 1.100 6.100L12 16.900 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.800L12 3z" />
          </svg>
          <span>
            <strong>4.3</strong> from 12 reviews on HotSpot
          </span>
        </div>
        <div className={styles.fact}>
          <PinIcon />
          <span>Flamingo branch, Addis Ababa</span>
        </div>
        <div className={styles.fact}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A4016" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <span>Open daily · [opening hours]</span>
        </div>
        <div className={styles.fact}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A4016" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
            <circle cx="7" cy="18" r="1.800" />
            <circle cx="17" cy="18" r="1.800" />
          </svg>
          <span>Delivery in Addis Ababa · [delivery terms]</span>
        </div>
      </div>
    </div>
  );
}

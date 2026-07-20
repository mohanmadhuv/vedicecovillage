import styles from "./siteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.column}>
        <p className={styles.wordmark}>Vedic Ecovillage</p>
        <p className={styles.address}>
          1732 Fletcher Rd
          <br />
          Gruetli-Laager, TN 37339
        </p>
      </div>
      <div className={styles.column}>
        <p className={styles.heading}>Explore</p>
        <a href="/volunteering">Volunteering</a>
        <a href="/visit">Visit</a>
        <a href="/join-donate">Join & Donate</a>
      </div>
      <div className={styles.column}>
        <p className={styles.heading}>A Krishna Life community</p>
        <p className={styles.tagline}>
          Devotional life and farm life, lived as one.
        </p>
      </div>
    </footer>
  );
}

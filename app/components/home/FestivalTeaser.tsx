import { SiteImage } from "../shared/SiteImage";
import styles from "./festivalTeaser.module.css";

export function FestivalTeaser() {
  return (
    <section className={styles.teaser}>
      <SiteImage
        src="/images/festival.png"
        alt="An outdoor festival gathering at golden hour"
        slot="Festival"
        aspect="16:9"
        className={styles.image}
      />
      <div className={styles.overlay}>
        <p className={styles.eyebrow}>Coming up</p>
        <h2 className={styles.title}>Festivals are open to everyone — guests, volunteers, and neighbors alike</h2>
        <a href="/visit" className={styles.link}>
          See the calendar →
        </a>
      </div>
    </section>
  );
}

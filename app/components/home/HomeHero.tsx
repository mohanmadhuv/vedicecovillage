import { SiteImage } from "../shared/SiteImage";
import styles from "./homeHero.module.css";

export function HomeHero() {
  return (
    <section className={styles.hero}>
      <SiteImage
        src="/images/community.png"
        alt="Community members sharing an outdoor meal together at golden hour, string lights overhead"
        slot="Home hero — community at dusk"
        aspect="16:9"
        className={styles.image}
      />
      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>Gruetli-Laager, Tennessee</p>
            <h1 className={styles.title}>Vedic Ecovillage</h1>
            <p className={styles.lead}>
              Same hour. Two lives. Come home to the one that&rsquo;s real.
            </p>
            <div className={styles.actions}>
              <a href="/visit" className={styles.primary}>
                Plan Your Visit
              </a>
              <a href="/volunteering" className={styles.secondary}>
                Volunteer
              </a>
            </div>
          </div>

          <div className={styles.scrollCue} aria-hidden="true">
            <span>Scroll</span>
            <span className={styles.scrollLine} />
          </div>
        </div>
      </div>
    </section>
  );
}

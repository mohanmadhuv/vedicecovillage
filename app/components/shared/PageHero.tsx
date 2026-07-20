import { SiteImage } from "./SiteImage";
import styles from "./pageHero.module.css";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  imageSlot,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  imageSlot: string;
}) {
  return (
    <section className={styles.hero}>
      <SiteImage
        src={image}
        alt={imageAlt}
        slot={imageSlot}
        aspect="16:9"
        className={styles.image}
      />
      <div className={styles.text}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.lead}>{lead}</p>
      </div>
    </section>
  );
}

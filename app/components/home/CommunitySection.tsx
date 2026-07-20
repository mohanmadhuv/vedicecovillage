import { SiteImage } from "../shared/SiteImage";
import styles from "./communitySection.module.css";

export function CommunitySection() {
  return (
    <section className={styles.community}>
      <div className={styles.imageWrap}>
        <SiteImage
          src="/images/community.png"
          alt="Community members sharing an outdoor meal at dusk"
          slot="Community meal"
          aspect="16:9"
        />
      </div>
      <div className={styles.text}>
        <p className={styles.eyebrow}>Built by the people who live here</p>
        <h2 className={styles.title}>A community, not a checklist of amenities</h2>
        <p className={styles.body}>
          Meals are shared, not served. Work is done together, not delegated. The
          people who live and stay here hold the place up — through the Morning
          Program, through festival preparation, through ordinary Tuesday chores.
          That's the actual offer: not a stay somewhere pretty, but a place to
          belong to.
        </p>
      </div>
    </section>
  );
}

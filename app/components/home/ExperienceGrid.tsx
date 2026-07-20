import { SiteImage } from "../shared/SiteImage";
import { Section, SectionHeading } from "../shared/Section";
import styles from "./experienceGrid.module.css";

const CARDS = [
  {
    slot: "Devotional life",
    image: "/images/experience-devotional.png",
    title: "Devotional Life & Darshan",
    body: "Morning kirtan, temple darshan, and Bhagavatam class — practice as it's always been, not staged for a crowd.",
  },
  {
    slot: "Farm & goshala",
    image: "/images/experience-farm.png",
    title: "Farm & Goshala",
    body: "Cows, gardens, and soil under your own hands. The farm isn't scenery here — it's how the days move.",
  },
  {
    slot: "Wellness & retreat",
    image: "/images/experience-wellness.png",
    title: "Wellness & Retreat",
    body: "Stillness earned through work, not bought as a luxury — yoga, breathwork, and rest woven into farm rhythm.",
  },
  {
    slot: "Volunteer & learn",
    image: "/images/experience-volunteer.png",
    title: "Volunteer & Learn",
    body: "Trade a season of city life for real skills — animal care, cooking, building — in a place that asks something of you.",
  },
];

export function ExperienceGrid() {
  return (
    <Section tone="cream">
      <SectionHeading
        eyebrow="One life, not two menus"
        title="What a day here actually looks like"
        lead="Devotional practice and farm life aren't separate tracks — everyone here moves through some version of all four."
      />
      <div className={styles.grid}>
        {CARDS.map((card) => (
          <article key={card.title} className={styles.card}>
            <SiteImage
              src={card.image}
              alt={card.title}
              slot={card.slot}
              aspect="4:3"
            />
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardBody}>{card.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

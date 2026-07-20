import type { Route } from "./+types/visit";
import { PageHero } from "../components/shared/PageHero";
import { InfoColumns } from "../components/shared/InfoColumns";
import { Section, SectionHeading } from "../components/shared/Section";
import { SiteImage } from "../components/shared/SiteImage";
import { CtaBand } from "../components/shared/CtaBand";
import styles from "./visit.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Visit — Vedic Ecovillage" },
    {
      name: "description",
      content:
        "Plan a visit to Vedic Ecovillage — temple darshan, Sunday Feast, festivals, and farm tours in Gruetli-Laager, TN.",
    },
  ];
}

export default function Visit() {
  return (
    <>
      <PageHero
        eyebrow="Visit"
        title="Come see it for yourself"
        lead="Whether it's an afternoon or an overnight stay, there's an easy way in — no formal introduction required."
        image="/images/visit-hero.png"
        imageAlt="A simple earthen and timber temple building among green hills"
        imageSlot="Visit hero"
      />

      <InfoColumns
        tone="cream"
        eyebrow="Daily rhythm"
        title="Temple schedule & Sunday Feast"
        columns={[
          {
            heading: "Morning Program",
            body: "Japa meditation, prayers, and class — open to visitors, no prior experience needed.",
          },
          {
            heading: "Deity darshan",
            body: "Available throughout the day. Come as you are; there's no dress code beyond basic modesty.",
          },
          {
            heading: "Sunday Feast",
            body: "Prasadam, kirtan, and community — our most visitor-friendly weekly gathering, and the easiest first visit.",
          },
        ]}
      />

      <Section tone="sage">
        <div className={styles.splitRow}>
          <div>
            <SectionHeading eyebrow="Day visits" title="Self-guided or with a farm tour" />
            <p className={styles.paragraph}>
              Walk the grounds on your own, or join a guided farm tour that takes you
              through the goshala, gardens, and temple. Either way, plan for at least
              two hours — most people end up staying longer than they meant to.
            </p>
          </div>
          <SiteImage
            src="/images/visit-temple.png"
            alt="A small altar with marigold flowers and oil lamps"
            slot="Temple altar"
            aspect="4:3"
          />
        </div>
      </Section>

      <InfoColumns
        tone="cream"
        eyebrow="Plan ahead"
        title="Festivals, directions & staying longer"
        columns={[
          {
            heading: "Festivals & events",
            body: "Calendar-based, open to guests, volunteers, and neighbors alike. Reach out for the current schedule — an integrated calendar is coming.",
          },
          {
            heading: "Getting here",
            body: "1732 Fletcher Rd, Gruetli-Laager, TN 37339 — Cumberland Plateau / Sequatchie Valley. Directions and what to bring available on request for now.",
          },
          {
            heading: "Staying overnight",
            body: "Retreat-stay accommodation is on the way. In the meantime, extended stays are handled through the Volunteering program.",
          },
        ]}
      />

      <CtaBand
        title="First visit or coming back — either way, we'd love to see you"
        links={[
          { href: "/join-donate", label: "Ask a question", primary: true },
          { href: "/volunteering", label: "Interested in staying longer?" },
        ]}
      />
    </>
  );
}

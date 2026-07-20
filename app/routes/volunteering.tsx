import type { Route } from "./+types/volunteering";
import { PageHero } from "../components/shared/PageHero";
import { InfoColumns } from "../components/shared/InfoColumns";
import { Section, SectionHeading } from "../components/shared/Section";
import { SiteImage } from "../components/shared/SiteImage";
import { CtaBand } from "../components/shared/CtaBand";
import styles from "./volunteering.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Volunteering — Vedic Ecovillage" },
    {
      name: "description",
      content:
        "Trade a season of city life for real farm skills, seva, and community at Vedic Ecovillage.",
    },
  ];
}

export default function Volunteering() {
  return (
    <>
      <PageHero
        eyebrow="Volunteering"
        title="A break from city life that asks something of you"
        lead="Volunteering here isn't a resume line — it's seva: farm work, cow care, and kitchen life folded into the community's actual rhythm, not a program built around visitors."
        image="/images/volunteer-hero.png"
        imageAlt="Hands tending a raised garden bed at golden hour"
        imageSlot="Volunteer hero"
      />

      <InfoColumns
        tone="cream"
        eyebrow="Day to day"
        title="What volunteering actually looks like"
        columns={[
          {
            heading: "Goshala & farm",
            body: (
              <ul>
                <li>Morning and evening cow care</li>
                <li>Garden beds, composting, seasonal planting</li>
                <li>General farm upkeep and building projects</li>
              </ul>
            ),
          },
          {
            heading: "Kitchen & prasadam",
            body: (
              <ul>
                <li>Cooking for the community and Sunday Feast</li>
                <li>Learning Krishna Cuisine as it's actually practiced</li>
                <li>Prep for festival-scale meals</li>
              </ul>
            ),
          },
          {
            heading: "Devotional life",
            body: (
              <ul>
                <li>Morning Program: japa, prayers, class</li>
                <li>Kirtan, on your own timeline — no pressure to perform</li>
                <li>Open invitation, not an obligation</li>
              </ul>
            ),
          },
        ]}
      />

      <Section tone="sage">
        <div className={styles.splitRow}>
          <SiteImage
            src="/images/volunteer-daily-life.png"
            alt="A simple farm kitchen with fresh bread and vegetables"
            slot="Daily life"
            aspect="4:3"
          />
          <div>
            <SectionHeading eyebrow="Who it's for" title="If any of this sounds familiar" />
            <p className={styles.paragraph}>
              People taking a real break from office life. Gap-time seekers who want
              their hands in something instead of a screen. Spiritually curious
              visitors who'd rather live the practice for a few weeks than read about
              it. You don't need farm experience or a formal devotional background —
              you need to be willing to actually participate.
            </p>
          </div>
        </div>
      </Section>

      <InfoColumns
        tone="cream"
        eyebrow="Structure"
        title="How a stay is shaped"
        columns={[
          {
            heading: "Day visit",
            body: "Join a single day of farm work and the Morning Program, no commitment beyond that day.",
          },
          {
            heading: "Extended work-exchange",
            body: "One to several weeks, accommodation and meals included in exchange for a full day's work — the model we expect most stays to actually look like.",
          },
          {
            heading: "What's included",
            body: "Simple shared accommodation, farm-grown meals, and full participation in community life. Booking is a placeholder for now — reach out directly to arrange a stay.",
          },
        ]}
      />

      <CtaBand
        title="Ready to trade a few weeks of city life for something real?"
        links={[
          { href: "/join-donate", label: "Get in touch", primary: true },
          { href: "/visit", label: "Or plan a day visit first" },
        ]}
      />
    </>
  );
}

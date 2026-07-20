import type { Route } from "./+types/join-donate";
import { PageHero } from "../components/shared/PageHero";
import { InfoColumns } from "../components/shared/InfoColumns";
import { Section, SectionHeading } from "../components/shared/Section";
import { CtaBand } from "../components/shared/CtaBand";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Join & Donate — Vedic Ecovillage" },
    {
      name: "description",
      content:
        "Support Vedic Ecovillage through giving, in-kind sponsorship, or becoming part of the community.",
    },
  ];
}

export default function JoinDonate() {
  return (
    <>
      <PageHero
        eyebrow="Join & Donate"
        title="Two ways to be part of this — give, or belong"
        lead="A one-time gift keeps the goshala fed and the temple running. Joining is something longer — a real place in the community."
        image="/images/donate-hero.png"
        imageAlt="Several hands placed together over rich brown soil"
        imageSlot="Give & support"
      />

      <InfoColumns
        tone="cream"
        eyebrow="Ways to give"
        title="Support the farm and temple directly"
        columns={[
          {
            heading: "One-time or recurring",
            body: "Direct donations keep daily operations running — a formal giving flow is coming; reach out for now to give directly.",
          },
          {
            heading: "In-kind sponsorship",
            body: (
              <ul>
                <li>Sponsor a cow's care through the goshala</li>
                <li>Sponsor a Sunday Feast or festival meal</li>
                <li>Contribute materials for a farm or temple project</li>
              </ul>
            ),
          },
          {
            heading: "Employer matching",
            body: "Our Benevity donation profile is being updated to link directly here — if your employer matches gifts through Benevity, check back shortly or reach out for the current link.",
          },
        ]}
      />

      <Section tone="sage">
        <SectionHeading
          eyebrow="Join"
          title="Membership is different from a gift"
          lead="Joining means a standing place in the community — the mailing list, seva opportunities on your own schedule, and a path toward becoming a longer-term resident or volunteer. It costs nothing to start; it asks for real participation over time."
        />
      </Section>

      <InfoColumns
        tone="cream"
        eyebrow="Transparency"
        title="Where support actually goes"
        columns={[
          { heading: "Welfare & support", body: "Community members' daily needs, especially during hard seasons." },
          { heading: "Goshala care", body: "Feed, veterinary care, and shelter for the cows who live here." },
          { heading: "Temple upkeep", body: "Maintaining the deities' service and the buildings that hold community life together." },
        ]}
      />

      <CtaBand
        title="Whichever way fits — thank you for considering it"
        links={[
          { href: "/visit", label: "See it in person first", primary: true },
          { href: "/volunteering", label: "Or give your time instead" },
        ]}
      />
    </>
  );
}

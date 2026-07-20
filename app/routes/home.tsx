import type { Route } from "./+types/home";
import { HomeHero } from "../components/home/HomeHero";
import { ExperienceGrid } from "../components/home/ExperienceGrid";
import { CommunitySection } from "../components/home/CommunitySection";
import { Testimonials } from "../components/home/Testimonials";
import { FestivalTeaser } from "../components/home/FestivalTeaser";
import { CtaBand } from "../components/shared/CtaBand";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Vedic Ecovillage — Krishna Life" },
    {
      name: "description",
      content:
        "A real farm community in the Cumberland Plateau blending Krishna consciousness with retreat life, stays, and courses.",
    },
  ];
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <ExperienceGrid />
      <CommunitySection />
      <Testimonials />
      <FestivalTeaser />
      <CtaBand
        title="Come see it for yourself — or help keep it going"
        links={[
          { href: "/visit", label: "Plan Your Visit", primary: true },
          { href: "/volunteering", label: "Volunteer" },
          { href: "/join-donate", label: "Join & Donate" },
        ]}
      />
    </>
  );
}

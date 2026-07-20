import { Section, SectionHeading } from "../shared/Section";
import styles from "./testimonials.module.css";

/**
 * PLACEHOLDER COPY — these are illustrative example quotes for layout
 * purposes only, not real visitor feedback. Do not ship to production
 * without replacing every entry with a real, attributed testimonial (or an
 * explicit opt-in quote) from an actual visitor/volunteer/family.
 */
const PLACEHOLDER_QUOTES = [
  {
    initials: "RS",
    name: "Rasika S.",
    role: "First-time visitor",
    quote:
      "I came for a Sunday feast expecting to stay an hour. I stayed until dark, mostly because nobody made me feel like I was interrupting anything.",
  },
  {
    initials: "MT",
    name: "Marcus T.",
    role: "Two-week volunteer",
    quote:
      "Nobody hands you a schedule. You show up to the goshala at 5:30 because the cows are hungry, not because it's on a checklist. That distinction changes everything.",
  },
  {
    initials: "AK",
    name: "Anjali K.",
    role: "Visited with her family",
    quote:
      "My kids ran around a real farm for the first time in their lives. I got quiet time at the temple for the first time in years. We both got what we needed.",
  },
];

export function Testimonials() {
  return (
    <Section tone="sage">
      <SectionHeading eyebrow="In their words" title="What people find here" />
      <div className={styles.grid}>
        {PLACEHOLDER_QUOTES.map((q) => (
          <figure key={q.name} className={styles.card}>
            <blockquote className={styles.quote}>&ldquo;{q.quote}&rdquo;</blockquote>
            <figcaption className={styles.attribution}>
              <span className={styles.avatar}>{q.initials}</span>
              <span>
                <span className={styles.name}>{q.name}</span>
                <span className={styles.role}>{q.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

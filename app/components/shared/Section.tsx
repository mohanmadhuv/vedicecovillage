import type { ReactNode } from "react";
import styles from "./section.module.css";

export function Section({
  children,
  tone = "cream",
  className,
}: {
  children: ReactNode;
  tone?: "cream" | "sage" | "ink";
  className?: string;
}) {
  return (
    <section className={`${styles.section} ${styles[tone]} ${className ?? ""}`}>
      <div className={styles.inner}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className={styles.heading}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={styles.title}>{title}</h2>
      {lead && <p className={styles.lead}>{lead}</p>}
    </div>
  );
}

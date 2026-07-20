import type { ReactNode } from "react";
import { Section, SectionHeading } from "./Section";
import styles from "./infoColumns.module.css";

export function InfoColumns({
  tone = "cream",
  eyebrow,
  title,
  lead,
  columns,
}: {
  tone?: "cream" | "sage" | "ink";
  eyebrow?: string;
  title: string;
  lead?: string;
  columns: { heading: string; body: ReactNode }[];
}) {
  return (
    <Section tone={tone}>
      <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
      <div className={styles.columns}>
        {columns.map((col) => (
          <div key={col.heading} className={styles.column}>
            <h3 className={styles.columnHeading}>{col.heading}</h3>
            <div className={styles.columnBody}>{col.body}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

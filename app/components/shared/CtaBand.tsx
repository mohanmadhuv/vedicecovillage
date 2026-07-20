import styles from "./ctaBand.module.css";

export function CtaBand({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string; primary?: boolean }[];
}) {
  return (
    <section className={styles.band}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.links}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={link.primary ? styles.primary : styles.secondary}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}

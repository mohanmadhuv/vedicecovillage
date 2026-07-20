import { useState } from "react";
import styles from "./siteImage.module.css";

interface SiteImageProps {
  /** Path under /public/images, e.g. "/images/hero-farm.png" */
  src: string;
  alt: string;
  /** Shown while `src` is missing/fails to load — same graceful-fallback pattern as the hero's Rive characters. */
  slot: string;
  aspect?: "16:9" | "4:3" | "1:1" | "3:4";
  className?: string;
}

/**
 * Renders the real image at `src` if it loads; falls back to a labeled,
 * palette-colored placeholder block if it's missing or fails to load. Lets
 * pages be built and reviewed before every image slot has real art —
 * generated art can be dropped into /public/images with the same filename
 * with no component changes needed.
 */
export function SiteImage({ src, alt, slot, aspect = "4:3", className }: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${styles.placeholder} ${styles[`aspect${aspect.replace(":", "x")}`]} ${className ?? ""}`}
        role="img"
        aria-label={alt}
      >
        <span className={styles.slotLabel}>{slot}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${styles.image} ${styles[`aspect${aspect.replace(":", "x")}`]} ${className ?? ""}`}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}

import { NavLink } from "react-router";
import styles from "./siteHeader.module.css";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/volunteering", label: "Volunteering" },
  { to: "/visit", label: "Visit" },
  { to: "/join-donate", label: "Join & Donate" },
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <NavLink to="/" className={styles.wordmark}>
        Vedic Ecovillage
      </NavLink>
      <nav className={styles.nav} aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.linkActive}` : styles.link
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

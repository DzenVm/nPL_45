import Link from "next/link";
import { primaryNav } from "@/content/nav";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        {/* Miejsce na logo pozostaje puste do czasu podłączenia domeny docelowej. */}
        <span className={styles.brandSlot} aria-hidden="true" />
        <nav className={styles.nav} aria-label="Nawigacja główna">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/pierwsze-kroki" className={styles.cta}>
          Zacznij od tego
        </Link>
      </div>
      <div className={`container ${styles.mobileNav}`}>
        {primaryNav.map((item) => (
          <Link key={item.href} href={item.href} className={styles.mobileLink}>
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}

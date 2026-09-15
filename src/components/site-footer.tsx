import Link from "next/link";
import { footerNav, primaryNav } from "@/content/nav";
import { siteConfig } from "@/lib/site-config";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.note}>
            Przeglądarkowa strategia gospodarcza dla jednego gracza — planowanie
            zasobów, szlaków handlowych i relacji z sąsiednimi frakcjami, bez
            instalacji i bez rywalizacji w czasie rzeczywistym.
          </p>
        </div>
        <div>
          <p className={styles.heading}>Nawigacja</p>
          <ul className={styles.list}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={styles.heading}>Informacje</p>
          <ul className={styles.list}>
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${siteConfig.contactEmail}`}>
                {siteConfig.contactEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={`container ${styles.bottom}`}>
        <span>© {year} · Wszystkie prawa zastrzeżone</span>
        {siteConfig.isPlaceholderDomain ? (
          <span className={styles.domainNote}>
            Docelowy adres domeny zostanie uzupełniony przed publikacją serwisu.
          </span>
        ) : null}
      </div>
    </footer>
  );
}

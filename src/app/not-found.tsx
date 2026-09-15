import Link from "next/link";
import { IllustrationCompass } from "@/components/illustrations";
import styles from "./content-page.module.css";

export default function NotFound() {
  return (
    <div className={`container ${styles.page}`}>
      <div style={{ maxWidth: "12rem", marginBottom: "1.5rem" }}>
        <IllustrationCompass />
      </div>
      <span className={styles.kicker}>Błąd 404</span>
      <h1 className={styles.title}>Tego regionu nie ma na mapie</h1>
      <p className={styles.lead}>
        Strona pod tym adresem nie istnieje albo została przeniesiona. Wróć na
        stronę główną albo sprawdź przewodnik po pierwszych krokach.
      </p>
      <p>
        <Link href="/">Strona główna</Link> · <Link href="/pierwsze-kroki">Pierwsze kroki</Link>
      </p>
    </div>
  );
}

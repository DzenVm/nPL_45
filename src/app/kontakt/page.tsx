import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import styles from "../content-page.module.css";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Adresy kontaktowe serwisu — pytania dotyczące rozgrywki, konta oraz spraw związanych z ochroną danych osobowych.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return (
    <div className={`container ${styles.page}`}>
      <span className={styles.kicker}>Kontakt</span>
      <h1 className={styles.title}>Napisz, jeśli coś wymaga wyjaśnienia</h1>
      <p className={styles.lead}>
        Nie ma tu formularza z automatyczną odpowiedzią — wiadomość trafia
        bezpośrednio na wskazany adres. Odpowiedź zwykle zajmuje kilka dni
        roboczych.
      </p>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Pytania o rozgrywkę i konto</h2>
        <p className={styles.cardBody}>
          Sprawy związane z działaniem regionu, zapisem postępu lub dostępem
          do konta.
        </p>
        <p className={styles.cardBody}>
          <a href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>
        </p>
      </div>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Sprawy techniczne</h2>
        <p className={styles.cardBody}>
          Zgłoszenia błędów wyświetlania, problemów z zapisem stanu regionu
          oraz uwagi dotyczące działania serwisu w przeglądarce.
        </p>
        <p className={styles.cardBody}>
          <a href={`mailto:${siteConfig.supportEmail}`}>
            {siteConfig.supportEmail}
          </a>
        </p>
      </div>

      <p className={styles.note}>
        W sprawach dotyczących ochrony danych osobowych szczegóły znajdziesz w{" "}
        <a href="/polityka-prywatnosci">polityce prywatności</a>.
      </p>
    </div>
  );
}

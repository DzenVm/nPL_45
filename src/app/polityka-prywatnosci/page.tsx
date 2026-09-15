import type { Metadata } from "next";
import { privacyLastUpdated, privacySections } from "@/content/legal";
import { siteConfig } from "@/lib/site-config";
import styles from "../content-page.module.css";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Polityka prywatności serwisu: jakie dane są przetwarzane, w jakim celu, jak długo są przechowywane oraz jakie prawa przysługują użytkownikowi.",
  alternates: { canonical: "/polityka-prywatnosci" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className={`container ${styles.page}`}>
      <span className={styles.kicker}>Dokument prawny</span>
      <h1 className={styles.title}>Polityka prywatności</h1>
      <p className={styles.updated}>
        Ostatnia aktualizacja: {privacyLastUpdated}
      </p>
      <p className={styles.lead}>
        Poniżej opisujemy, jakie dane przetwarzamy w związku z korzystaniem z
        serwisu oraz jakie prawa przysługują każdej osobie, która z niego
        korzysta.
      </p>

      {privacySections.map((section) => (
        <div key={section.title}>
          <h2 className={styles.blockTitle}>{section.title}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      ))}

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Kontakt w sprawach danych osobowych</h2>
        <p className={styles.cardBody}>
          Pytania dotyczące przetwarzania danych osobowych można kierować na
          adres{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </div>
    </div>
  );
}

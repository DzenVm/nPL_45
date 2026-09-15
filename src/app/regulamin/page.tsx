import type { Metadata } from "next";
import { termsLastUpdated, termsSections } from "@/content/legal";
import styles from "../content-page.module.css";

export const metadata: Metadata = {
  title: "Regulamin",
  description:
    "Regulamin korzystania z przeglądarkowej strategii dla jednego gracza: warunki korzystania z serwisu, zasady dotyczące konta oraz odpowiedzialność.",
  alternates: { canonical: "/regulamin" },
};

export default function TermsPage() {
  return (
    <div className={`container ${styles.page}`}>
      <span className={styles.kicker}>Dokument prawny</span>
      <h1 className={styles.title}>Regulamin serwisu</h1>
      <p className={styles.updated}>
        Ostatnia aktualizacja: {termsLastUpdated}
      </p>

      {termsSections.map((section) => (
        <div key={section.title}>
          <h2 className={styles.blockTitle}>{section.title}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

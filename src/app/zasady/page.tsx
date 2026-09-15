import type { Metadata } from "next";
import { rulesIntro, rulesPoints } from "@/content/rules";
import styles from "../content-page.module.css";

export const metadata: Metadata = {
  title: "Zasady rozgrywki",
  description:
    "Zasady przeglądarkowej strategii dla jednego gracza: tempo decyzji, kalendarz świata gry i to, czego celowo w rozgrywce nie ma.",
  alternates: { canonical: "/zasady" },
};

export default function RulesPage() {
  return (
    <div className={`container ${styles.page}`}>
      <span className={styles.kicker}>Zasady</span>
      <h1 className={styles.title}>{rulesIntro.title}</h1>
      <p className={styles.lead}>{rulesIntro.lead}</p>

      {rulesPoints.map((point) => (
        <div className={styles.card} key={point.title}>
          <h2 className={styles.cardTitle}>{point.title}</h2>
          <p className={styles.cardBody}>{point.body}</p>
        </div>
      ))}
    </div>
  );
}

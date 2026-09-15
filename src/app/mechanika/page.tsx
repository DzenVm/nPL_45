import type { Metadata } from "next";
import { mechanicsIntro, mechanicsSections } from "@/content/mechanics";
import styles from "../content-page.module.css";

export const metadata: Metadata = {
  title: "Mechanika gry",
  description:
    "Szczegółowy opis mechanik przeglądarkowej strategii dla jednego gracza: poletka, magazyny, szlaki handlowe, rzemiosło i relacje z sąsiednimi frakcjami.",
  alternates: { canonical: "/mechanika" },
};

export default function MechanicsPage() {
  return (
    <div className={`container ${styles.page}`}>
      <span className={styles.kicker}>Mechanika rozgrywki</span>
      <h1 className={styles.title}>{mechanicsIntro.title}</h1>
      <p className={styles.lead}>{mechanicsIntro.lead}</p>

      {mechanicsSections.map((section) => (
        <div key={section.title}>
          <h2 className={styles.blockTitle}>{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

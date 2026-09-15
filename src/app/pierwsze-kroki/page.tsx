import type { Metadata } from "next";
import {
  gettingStartedIntro,
  gettingStartedNote,
  gettingStartedSteps,
} from "@/content/getting-started";
import {
  IllustrationCompass,
  IllustrationCraft,
  IllustrationRoutes,
  IllustrationStorehouse,
} from "@/components/illustrations";
import styles from "../content-page.module.css";

export const metadata: Metadata = {
  title: "Pierwsze kroki",
  description:
    "Przewodnik po pierwszym tygodniu rozgrywki: rozpoznanie mapy, pierwsza osada, pierwszy szlak handlowy i pierwszy przegląd bilansu zasobów.",
  alternates: { canonical: "/pierwsze-kroki" },
};

const stepIllustrations = [
  IllustrationCompass,
  IllustrationStorehouse,
  IllustrationRoutes,
  IllustrationCraft,
];

export default function GettingStartedPage() {
  return (
    <div className={`container ${styles.page}`}>
      <span className={styles.kicker}>Przewodnik startowy</span>
      <h1 className={styles.title}>{gettingStartedIntro.title}</h1>
      <p className={styles.lead}>{gettingStartedIntro.lead}</p>

      {gettingStartedSteps.map((step, index) => {
        const Illustration = stepIllustrations[index] ?? IllustrationCompass;
        return (
          <div className={styles.stepCard} key={step.title}>
            <div className={styles.stepIllustration}>
              <Illustration />
            </div>
            <div>
              <span className={styles.stepDay}>{step.day}</span>
              <h2 className={styles.stepTitle}>{step.title}</h2>
              {step.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        );
      })}

      <p className={styles.note}>{gettingStartedNote}</p>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getWorldCycle } from "@/lib/world-cycle";
import { siteConfig } from "@/lib/site-config";
import {
  closing,
  decisionPoints,
  hero,
  introParagraphs,
  rhythmSteps,
  startSteps,
  worldPillars,
} from "@/content/home";
import { faqItems } from "@/content/faq";
import { StrategyCanvas } from "@/components/strategy-canvas";
import { Reveal } from "@/components/reveal";
import { Timeline } from "@/components/timeline";
import { FaqAccordion } from "@/components/faq-accordion";
import { ArrowIcon } from "@/components/icons";
import {
  IllustrationCompass,
  IllustrationCraft,
  IllustrationFactions,
  IllustrationRoutes,
  IllustrationStorehouse,
  IllustrationTerrain,
} from "@/components/illustrations";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Strona główna",
  description:
    "Przeglądarkowa strategia gospodarcza dla jednego gracza — mapa regionu, magazyny, szlaki handlowe i relacje z sąsiednimi frakcjami, opisane od pierwszego dnia rozgrywki.",
};

const pillarIllustrations = [
  IllustrationRoutes,
  IllustrationStorehouse,
  IllustrationCraft,
  IllustrationFactions,
];

export default function HomePage() {
  const cycle = getWorldCycle();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Game",
    name: "Przeglądarkowa strategia dla jednego gracza",
    description:
      "Przeglądarkowa strategia gospodarcza dla jednego gracza: zarządzanie regionem, magazynami, szlakami handlowymi i relacjami z sąsiednimi frakcjami.",
    genre: "Strategia ekonomiczna",
    gamePlatform: "Web browser",
    numberOfPlayers: "1",
    inLanguage: "pl-PL",
    url: siteConfig.url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container">
        <section className={styles.hero}>
          <StrategyCanvas />
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>{hero.eyebrow}</span>
            <h1 className={styles.heroTitle}>{hero.title}</h1>
            <p className={styles.heroLead}>{hero.lead}</p>
            <div className={styles.heroActions}>
              <Link href="/mechanika" className={styles.primaryButton}>
                {hero.primaryCta}
                <ArrowIcon className={styles.icon} />
              </Link>
              <Link href="/pierwsze-kroki" className={styles.secondaryButton}>
                {hero.secondaryCta}
              </Link>
            </div>
          </div>

          <div className={styles.cycleBar}>
            <div>
              <span className={styles.cycleLabel}>Aktualny cykl świata</span>
              <p className={styles.cycleValue}>
                Rok {cycle.year} · {cycle.phaseName} · dzień {cycle.dayInPhase}
                {" "}z {cycle.phaseLengthDays}
              </p>
            </div>
            <p className={styles.cycleNote}>{cycle.phaseNote}</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.introGrid}>
            <Reveal>
              <span className={styles.sectionKicker}>Czym jest ta rozgrywka</span>
              <h2>Region, który liczy dni po swojemu</h2>
              {introParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>
            <Reveal as="div" className={styles.introIllustration} delayMs={120}>
              <IllustrationTerrain />
            </Reveal>
          </div>
        </section>

        <section className={styles.section} id="mechanika-skrot">
          <div className={styles.sectionHead}>
            <span className={styles.sectionKicker}>Jak zbudowany jest świat gry</span>
            <h2>Cztery elementy, które trzeba trzymać w równowadze</h2>
          </div>
          <div className={styles.pillarGrid}>
            {worldPillars.map((pillar, index) => {
              const Illustration = pillarIllustrations[index] ?? IllustrationTerrain;
              return (
                <Reveal
                  as="article"
                  key={pillar.title}
                  className={styles.pillarCard}
                  delayMs={index * 80}
                >
                  <div className={styles.pillarIllustration}>
                    <Illustration />
                  </div>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarBody}>{pillar.body}</p>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionKicker}>Rytm jednej rozgrywki</span>
            <h2>Od pierwszej osady do utrzymania przewagi</h2>
          </div>
          <Timeline steps={rhythmSteps} />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionKicker}>Decyzje, które mają znaczenie</span>
            <h2>Trzy wybory, które wracają co sezon</h2>
          </div>
          <div className={styles.decisionList}>
            {decisionPoints.map((point, index) => (
              <Reveal
                as="article"
                key={point.title}
                className={styles.decisionCard}
                delayMs={index * 80}
              >
                <h3 className={styles.decisionTitle}>{point.title}</h3>
                <p className={styles.decisionBody}>{point.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionKicker}>Twoje pierwsze kroki</span>
            <h2>Zanim otworzysz swój pierwszy region</h2>
          </div>
          <div className={styles.startGrid}>
            <ol className={styles.startList}>
              {startSteps.map((step, index) => (
                <li className={styles.startItem} key={step.title}>
                  <span className={styles.startBadge} aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <p className={styles.startTitle}>{step.title}</p>
                    <p className={styles.startBody}>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Reveal as="div" className={styles.startAside} delayMs={100}>
              <IllustrationCompass />
              <p className={styles.startAsideText}>
                Pełny przewodnik po pierwszym tygodniu, dzień po dniu, znajdziesz
                na stronie{" "}
                <Link href="/pierwsze-kroki">pierwszych kroków</Link>.
              </p>
            </Reveal>
          </div>
        </section>

        <section className={`${styles.section} ${styles.faqSection}`}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionKicker}>Najczęstsze pytania</span>
            <h2>To, o co pytają najczęściej przed pierwszą sesją</h2>
          </div>
          <FaqAccordion items={faqItems} />
        </section>

        <section className={styles.section}>
          <div className={styles.closing}>
            <h2>{closing.title}</h2>
            <p>{closing.body}</p>
            <div className={styles.closingActions}>
              <Link href="/pierwsze-kroki" className={styles.closingButton}>
                Przejdź do przewodnika
                <ArrowIcon className={styles.icon} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

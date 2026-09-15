import styles from "./timeline.module.css";

export function Timeline({
  steps,
}: {
  steps: { phase: string; label: string; body: string }[];
}) {
  return (
    <div className={styles.timeline}>
      {steps.map((step) => (
        <div className={styles.step} key={step.phase}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.phase}>{step.phase}</span>
          <p className={styles.label}>{step.label}</p>
          <p className={styles.body}>{step.body}</p>
        </div>
      ))}
    </div>
  );
}

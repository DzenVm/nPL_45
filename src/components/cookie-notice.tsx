"use client";

import { useEffect, useState } from "react";
import styles from "./cookie-notice.module.css";

const STORAGE_KEY = "cookie-zgoda-v1";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Odczyt localStorage musi poczekać na zamontowanie po stronie klienta,
    // żeby wynik SSR i pierwszy render w przeglądarce się zgadzały.
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- jednorazowa synchronizacja ze stanem przeglądarki po montowaniu
      if (!stored) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function decide(value: "zaakceptowano" | "odrzucono") {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Prywatny tryb przeglądarki może blokować localStorage — banner po
      // prostu pojawi się ponownie przy kolejnej wizycie, bez błędu dla użytkownika.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className={styles.wrapper} role="dialog" aria-live="polite">
      <p className={styles.text}>
        Serwis używa niezbędnych plików cookie do utrzymania sesji oraz —
        wyłącznie po Twojej zgodzie — opcjonalnych plików analitycznych.
        Szczegóły w{" "}
        <a href="/polityka-prywatnosci">polityce prywatności</a>.
      </p>
      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.button} ${styles.decline}`}
          onClick={() => decide("odrzucono")}
        >
          Tylko niezbędne
        </button>
        <button
          type="button"
          className={`${styles.button} ${styles.accept}`}
          onClick={() => decide("zaakceptowano")}
        >
          Akceptuję
        </button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lekki zamiennik bibliotek animacyjnych — pojedynczy IntersectionObserver
 * na sekcję, bez zależności zewnętrznych i bez layoutowego przeliczania na scroll.
 */
export function useReveal<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- jednorazowa detekcja braku wsparcia przy montowaniu
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);

    // Zabezpieczenie na wypadek, gdyby sekcja nigdy nie weszła w viewport
    // w sposób wykrywalny przez observer (np. bardzo długa strona,
    // automatyczne narzędzia renderujące bez realnego przewijania) —
    // treść nie może zostać trwale ukryta.
    const fallback = window.setTimeout(() => setVisible(true), 1500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [threshold]);

  return { ref, visible };
}

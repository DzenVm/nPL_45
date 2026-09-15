/**
 * Deterministyczny, oparty wyłącznie na kalendarzu "cykl świata".
 * Liczony od stałego punktu odniesienia, więc
 * każde odświeżenie strony (SSR) w danym dniu zwraca ten sam wynik,
 * a wraz z upływem dni faza świata przechodzi dalej sama, bez zaplecza.
 */

const EPOCH = Date.UTC(2024, 0, 1); // dzień 1. epoki świata
const DAY_MS = 24 * 60 * 60 * 1000;
const PHASE_LENGTH_DAYS = 21;

const PHASES = [
  {
    name: "Odwilż",
    note: "Śniegi schodzą z granic regionu, drogi handlowe wracają do użytku, a magazyny wymagają nowego bilansu.",
  },
  {
    name: "Żniwa",
    note: "Największe okno na spichrz i eksport nadwyżek — plan zbiorów decyduje o zapasach na resztę roku.",
  },
  {
    name: "Przesilenie",
    note: "Sąsiednie frakcje przeliczają swoje priorytety — to moment na rewizję sojuszy i granic wpływów.",
  },
  {
    name: "Spoczynek",
    note: "Tempo rozgrywki spada, koszty utrzymania rosną — dobry moment na inwestycje długoterminowe.",
  },
] as const;

export interface WorldCycle {
  dayOfEra: number;
  year: number;
  dayInYear: number;
  phaseIndex: number;
  phaseName: string;
  phaseNote: string;
  dayInPhase: number;
  phaseLengthDays: number;
  computedAtIso: string;
}

export function getWorldCycle(now: Date = new Date()): WorldCycle {
  const dayOfEra = Math.max(0, Math.floor((now.getTime() - EPOCH) / DAY_MS));
  const yearLength = PHASE_LENGTH_DAYS * PHASES.length;
  const year = Math.floor(dayOfEra / yearLength) + 1;
  const dayInYear = dayOfEra % yearLength;
  const phaseIndex = Math.floor(dayInYear / PHASE_LENGTH_DAYS) % PHASES.length;
  const dayInPhase = (dayInYear % PHASE_LENGTH_DAYS) + 1;
  const phase = PHASES[phaseIndex]!;

  return {
    dayOfEra,
    year,
    dayInYear: dayInYear + 1,
    phaseIndex,
    phaseName: phase.name,
    phaseNote: phase.note,
    dayInPhase,
    phaseLengthDays: PHASE_LENGTH_DAYS,
    computedAtIso: now.toISOString(),
  };
}

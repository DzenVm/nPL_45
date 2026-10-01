# Przeglądarkowa strategia — SSR na Next.js 16

Informacyjno-promocyjny serwis o przeglądarkowej strategii gospodarczej dla
jednego gracza. Cały serwis renderowany jest po stronie serwera
(`export const dynamic = "force-dynamic"` w `src/app/layout.tsx`) — strona
główna dodatkowo liczy w czasie rzeczywistym bieżący "cykl świata" gry
(`src/lib/world-cycle.ts`) na podstawie daty żądania.

## Stos technologiczny

- Next.js 16 (App Router) + React 19 + TypeScript
- Czysty CSS (CSS Modules + zmienne CSS), bez Tailwind
- `next/font` — Fraunces (nagłówki) + Manrope (tekst), pełne wsparcie
  polskich znaków diakrytycznych
- Własne ilustracje inline-SVG (`src/components/illustrations.tsx`) —
  bez zdjęć, bez zewnętrznych bibliotek ikon
- Ręcznie napisana animacja tła w hero na `<canvas>`
  (`src/components/strategy-canvas.tsx`) — bez bibliotek animacyjnych
- Lekki hook na `IntersectionObserver` zamiast Framer Motion
  (`src/lib/use-reveal.ts`)

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Serwis wystartuje na `http://localhost:3000`.

## Zmienne środowiskowe

Skopiuj `.env.example` do `.env.local` i ustaw publiczny adres witryny:

```bash
cp .env.example .env.local
```

`NEXT_PUBLIC_SITE_URL` jest źródłem prawdy o domenie — wykorzystują
je metadane SEO, `sitemap.xml`, `robots.txt` oraz adresy kontaktowe w stopce
i na stronie kontaktowej. Domyślny adres witryny to `https://xanbert.biz`.

## Build produkcyjny

```bash
npm run build
npm run start
```

## Struktura treści

Cała treść tekstowa serwisu znajduje się w `src/content/*.ts` — oddzielnie
od komponentów, co ułatwia dalszą edycję kopii bez dotykania JSX.

## Deploy na Vercel

1. Zaimportuj repozytorium w Vercel jako projekt Next.js (autodetekcja,
   framework preset ustawi się automatycznie).
2. W ustawieniach projektu (Settings → Environment Variables) dodaj
   `NEXT_PUBLIC_SITE_URL=https://xanbert.biz`.
3. Dodaj `xanbert.biz` w Settings → Domains i skonfiguruj rekordy DNS
   wskazane przez Vercel u rejestratora domeny.
4. Deploy — komenda budowania (`next build`) i uruchomieniowa są
   standardowe dla frameworka Next.js i nie wymagają dodatkowej konfiguracji
   w `vercel.json`.

Domena musi być również dodana w panelu hostingu, a jej rekordy DNS
skonfigurowane u rejestratora domeny.

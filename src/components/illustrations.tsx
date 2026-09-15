/**
 * Zestaw własnych ilustracji SVG w jednej stylistyce "mapy sztabowej" —
 * płaskie, warstwowe kształty terenu, bez zdjęć i bez gotowych zestawów ikon.
 * Każda ilustracja jest osobną kompozycją dopasowaną do treści sekcji.
 */

type IllustrationProps = {
  className?: string;
};

const shared = {
  role: "img" as const,
  "aria-hidden": true,
  focusable: false,
};

export function IllustrationTerrain({ className }: IllustrationProps) {
  return (
    <svg
      {...shared}
      className={className}
      viewBox="0 0 560 420"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="560" height="420" rx="24" fill="var(--color-bg-inset)" />
      <path
        d="M0 300 C 90 250, 160 320, 240 270 C 320 220, 380 290, 460 250 C 500 230, 540 260, 560 250 V420 H0 Z"
        fill="var(--color-teal)"
        opacity="0.9"
      />
      <path
        d="M0 340 C 100 300, 190 360, 280 320 C 360 285, 430 330, 560 300 V420 H0 Z"
        fill="var(--color-teal-strong)"
      />
      <path
        d="M40 190 L120 140 L210 195 L150 240 Z"
        fill="var(--color-copper)"
        opacity="0.85"
      />
      <path
        d="M300 150 L390 110 L470 165 L400 210 L330 195 Z"
        fill="var(--color-clay)"
        opacity="0.8"
      />
      <path
        d="M180 90 L230 60 L280 95 L245 130 L195 125 Z"
        fill="var(--color-copper-strong)"
        opacity="0.7"
      />
      <g stroke="var(--color-bg-elevated)" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" opacity="0.8">
        <path d="M130 210 C 200 230, 260 200, 340 190" fill="none" />
        <path d="M340 190 C 390 185, 420 210, 470 200" fill="none" />
      </g>
      <g fill="var(--color-bg-elevated)">
        <circle cx="130" cy="210" r="6" />
        <circle cx="340" cy="190" r="7" />
        <circle cx="470" cy="200" r="5" />
      </g>
      <g stroke="var(--color-ink)" strokeOpacity="0.12" strokeWidth="1">
        <path d="M0 250 C 120 220, 220 270, 340 240 C 420 220, 480 250, 560 235" fill="none" />
      </g>
    </svg>
  );
}

export function IllustrationStorehouse({ className }: IllustrationProps) {
  return (
    <svg
      {...shared}
      className={className}
      viewBox="0 0 320 260"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="320" height="260" rx="20" fill="var(--color-bg-inset)" />
      <rect x="60" y="150" width="60" height="70" fill="var(--color-copper)" />
      <rect x="130" y="120" width="60" height="100" fill="var(--color-copper-strong)" />
      <rect x="200" y="165" width="55" height="55" fill="var(--color-clay)" />
      <path d="M55 150 L90 118 L125 150 Z" fill="var(--color-teal-strong)" />
      <path d="M125 120 L160 90 L195 120 Z" fill="var(--color-teal-strong)" />
      <path d="M195 165 L227 138 L260 165 Z" fill="var(--color-teal-strong)" />
      <g fill="var(--color-bg-elevated)" opacity="0.9">
        <rect x="75" y="175" width="10" height="10" />
        <rect x="95" y="175" width="10" height="10" />
        <rect x="145" y="145" width="10" height="10" />
        <rect x="165" y="145" width="10" height="10" />
        <rect x="145" y="165" width="10" height="10" />
        <rect x="215" y="185" width="10" height="10" />
      </g>
      <line x1="30" y1="220" x2="290" y2="220" stroke="var(--color-ink)" strokeOpacity="0.15" strokeWidth="2" />
    </svg>
  );
}

export function IllustrationRoutes({ className }: IllustrationProps) {
  return (
    <svg
      {...shared}
      className={className}
      viewBox="0 0 320 260"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="320" height="260" rx="20" fill="var(--color-bg-inset)" />
      <g fill="var(--color-teal)" opacity="0.25">
        <circle cx="60" cy="200" r="70" />
        <circle cx="260" cy="70" r="80" />
      </g>
      <path
        d="M55 205 C 100 160, 140 190, 175 150 C 205 116, 235 130, 262 90"
        fill="none"
        stroke="var(--color-copper-strong)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="1 14"
      />
      <g fill="var(--color-clay)">
        <circle cx="55" cy="205" r="10" />
        <circle cx="175" cy="150" r="8" />
        <circle cx="262" cy="90" r="10" />
      </g>
      <g stroke="var(--color-ink)" strokeOpacity="0.18" strokeWidth="1.5">
        <circle cx="55" cy="205" r="18" fill="none" />
        <circle cx="262" cy="90" r="18" fill="none" />
      </g>
    </svg>
  );
}

export function IllustrationCraft({ className }: IllustrationProps) {
  return (
    <svg
      {...shared}
      className={className}
      viewBox="0 0 320 260"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="320" height="260" rx="20" fill="var(--color-bg-inset)" />
      <circle cx="160" cy="130" r="80" fill="var(--color-teal)" opacity="0.18" />
      <path d="M110 190 L110 110 L160 80 L210 110 L210 190 Z" fill="var(--color-copper)" />
      <rect x="140" y="150" width="40" height="40" fill="var(--color-teal-strong)" />
      <path d="M95 112 L160 74 L225 112 L160 148 Z" fill="var(--color-copper-strong)" />
      <g fill="var(--color-clay)">
        <circle cx="70" cy="200" r="10" />
        <circle cx="98" cy="215" r="7" />
        <circle cx="250" cy="200" r="10" />
        <circle cx="222" cy="215" r="7" />
      </g>
    </svg>
  );
}

export function IllustrationFactions({ className }: IllustrationProps) {
  return (
    <svg
      {...shared}
      className={className}
      viewBox="0 0 320 260"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="320" height="260" rx="20" fill="var(--color-bg-inset)" />
      <path d="M0 0 H110 V260 H0 Z" fill="var(--color-teal)" opacity="0.5" />
      <path d="M110 0 H220 V260 H110 Z" fill="var(--color-copper)" opacity="0.35" />
      <path d="M220 0 H320 V260 H220 Z" fill="var(--color-clay)" opacity="0.35" />
      <line x1="110" y1="0" x2="110" y2="260" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="6 6" />
      <line x1="220" y1="0" x2="220" y2="260" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="6 6" />
      <g fill="var(--color-bg-elevated)" stroke="var(--color-ink)" strokeOpacity="0.2">
        <circle cx="55" cy="130" r="14" />
        <circle cx="165" cy="90" r="14" />
        <circle cx="270" cy="150" r="14" />
      </g>
    </svg>
  );
}

export function IllustrationCompass({ className }: IllustrationProps) {
  return (
    <svg
      {...shared}
      className={className}
      viewBox="0 0 320 260"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="320" height="260" rx="20" fill="var(--color-bg-inset)" />
      <circle cx="160" cy="130" r="90" fill="none" stroke="var(--color-ink)" strokeOpacity="0.15" strokeWidth="1.5" />
      <circle cx="160" cy="130" r="62" fill="var(--color-teal)" opacity="0.15" />
      <path d="M160 70 L182 130 L160 190 L138 130 Z" fill="var(--color-copper)" />
      <path d="M160 70 L182 130 L160 130 Z" fill="var(--color-copper-strong)" />
      <path d="M160 190 L138 130 L160 130 Z" fill="var(--color-clay)" />
      <circle cx="160" cy="130" r="7" fill="var(--color-bg-elevated)" stroke="var(--color-ink)" strokeOpacity="0.3" />
    </svg>
  );
}

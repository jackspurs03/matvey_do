type BrushProps = {
  variant?: number;
  className?: string;
  color?: string;
  weight?: number;
  filter?: 'a' | 'b';
};

/** Широкие мазки: набор рукописных траекторий, а не генератор пятен. */
const STROKES: string[][] = [
  ['M-60 400 C 190 170 400 520 630 250 C 760 100 900 180 1080 110'],
  ['M120 -40 C 250 170 170 320 350 440 C 500 540 700 470 880 610'],
  ['M-30 540 C 250 430 400 200 650 230 C 830 250 930 400 1060 480'],
  ['M-40 250 C 180 340 330 120 520 200 C 700 275 760 470 1040 430'],
  ['M180 620 C 300 400 260 200 470 90 C 620 15 800 120 900 60'],
  ['M-20 470 C 200 540 320 380 520 430 C 720 480 830 330 1050 360'],
];

export function Brush({ variant = 0, className, color = '#0B0B0B', weight = 150, filter = 'a' }: BrushProps) {
  const paths = STROKES[Math.abs(variant) % STROKES.length];
  return (
    <svg className={className} viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={weight}
          strokeLinecap="round"
          filter={`url(#brush-${filter})`}
        />
      ))}
    </svg>
  );
}

export function BrushDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <defs>
        <filter id="brush-a" x="-15%" y="-25%" width="130%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.014 0.03" numOctaves="4" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="30" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.35" />
        </filter>
        <filter id="brush-b" x="-15%" y="-25%" width="130%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves="3" seed="5" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="20" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
      </defs>
    </svg>
  );
}

export const strokeVariants = STROKES.length;

/** Короткий мазок-«отпечаток» для свотча на карточке товара. */
const DABS = [
  'M14 64 C 34 40 58 40 86 32',
  'M12 46 C 38 64 60 44 88 58',
  'M16 74 C 36 52 54 66 82 38',
  'M18 34 C 42 48 54 30 84 46',
  'M12 56 C 40 50 56 70 88 52',
  'M20 66 C 34 42 62 38 82 62',
];

export function BrushMark({ variant = 0, className }: { variant?: number; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      style={{ transform: `rotate(${(variant * 37) % 360}deg)` }}
    >
      <path
        d={DABS[Math.abs(variant) % DABS.length]}
        fill="none"
        stroke="#0B0B0B"
        strokeWidth={26}
        strokeLinecap="round"
        filter="url(#brush-b)"
      />
    </svg>
  );
}

export function variantFor(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return Math.abs(h) % STROKES.length;
}

export function readable(hex: string): string {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? '#0B0B0B' : '#F5F2EC';
}

export function tint(hex: string, alpha = 0.12): string {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

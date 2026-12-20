import { useMemo } from 'react';

type Flake = {
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  sway: number;
};

export function Snowfall({ count = 70 }: { count?: number }) {
  const flakes = useMemo<Flake[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: `${(i * 83.7) % 100}%`,
        size: 5 + ((i * 11) % 9),
        duration: 7 + ((i * 13) % 8),
        delay: -((i * 2.9) % 15),
        drift: ((i * 37) % 80) - 40,
        sway: 2 + ((i * 7) % 4),
        opacity: 0.55 + ((i * 19) % 45) / 100,
      })),
    [count],
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className={`snowflake ${i % 9 === 0 ? 'snowflake-star' : ''}`}
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s, ${f.sway}s`,
            animationDelay: `${f.delay}s, ${f.delay / 2}s`,
            ['--drift' as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

export function ChristmasRibbon({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex max-w-7xl items-center justify-center gap-3 px-6 text-[11px] font-bold uppercase tracking-[0.22em] ${
        tone === 'dark' ? 'text-gold-300' : 'text-gold-700'
      }`}
    >
      <span className="h-px w-10 bg-current opacity-40" />
      <span className="flex items-center gap-2">
        <span className="text-[14px] leading-none">❄</span>
        Joyeuses fêtes
        <span className="text-[14px] leading-none">❄</span>
      </span>
      <span className="h-px w-10 bg-current opacity-40" />
    </div>
  );
}

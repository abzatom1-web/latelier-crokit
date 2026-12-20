import { useMemo } from 'react';

type Flake = {
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  sway: number;
  spin: number;
};

export function Snowfall({ count = 70 }: { count?: number }) {
  const flakes = useMemo<Flake[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: `${(i * 83.7) % 100}%`,
        size: 20 + ((i * 17) % 22),
        duration: 8 + ((i * 13) % 8),
        delay: -((i * 2.9) % 15),
        drift: ((i * 37) % 80) - 40,
        sway: 2 + ((i * 7) % 4),
        spin: 6 + ((i * 11) % 10),
        opacity: 0.5 + ((i * 19) % 50) / 100,
      })),
    [count],
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: f.left,
            fontSize: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s, ${f.sway}s, ${f.spin}s`,
            animationDelay: `${f.delay}s, ${f.delay / 2}s, 0s`,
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

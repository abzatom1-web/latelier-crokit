import { useMemo } from 'react';

type Flake = {
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
};

export function Snowfall({ count = 40 }: { count?: number }) {
  const flakes = useMemo<Flake[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: `${(i * 97.3) % 100}%`,
        size: 3 + ((i * 7) % 5),
        duration: 9 + ((i * 13) % 10),
        delay: -((i * 3.7) % 14),
        drift: ((i * 31) % 60) - 30,
        opacity: 0.4 + ((i * 17) % 50) / 100,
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
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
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
        <span className="text-[13px] leading-none">❄</span>
        Joyeuses fêtes
        <span className="text-[13px] leading-none">❄</span>
      </span>
      <span className="h-px w-10 bg-current opacity-40" />
    </div>
  );
}

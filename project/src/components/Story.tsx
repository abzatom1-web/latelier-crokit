import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ClipReveal, Reveal, Stagger, StaggerItem } from './Reveal';

const SHOP_IMG = '/assets/images/4.jpg';
const HANDS_IMG = '/assets/images/8.jpg';

const stats = [
  { value: '100%', label: 'Fait maison' },
  { value: '5+ ans', label: "D'amour dans la pâte" },
  { value: 'Selouane', label: 'Casablanca, Maroc' },
];

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const shopImgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const handsImgY = useTransform(scrollYProgress, [0, 1], [10, -14]);

  return (
    <section
      ref={sectionRef}
      id="histoire"
      className="relative overflow-hidden bg-cream-100 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Images */}
          <div className="relative order-2 lg:order-1">
            <ClipReveal className="rounded-t-[5rem] rounded-b-2xl shadow-2xl shadow-bordeaux-900/20">
              <motion.div style={{ y: shopImgY }} className="will-change-transform">
                <img
                  src={SHOP_IMG}
                  alt="Devanture de l'atelier Crok'it"
                  className="aspect-[4/3] w-full scale-[1.08] object-cover"
                />
              </motion.div>
            </ClipReveal>
            <ClipReveal
              delay={0.15}
              className="absolute -bottom-8 -right-4 w-2/5 rounded-t-[2.5rem] rounded-b-xl border-4 border-cream-100 shadow-xl transition-transform duration-500 hover:-rotate-3 sm:-right-8"
            >
              <motion.div style={{ y: handsImgY }} className="will-change-transform">
                <img
                  src={HANDS_IMG}
                  alt="Présentoir de biscuits artisanaux dans l'atelier Crok'it"
                  className="aspect-square w-full scale-[1.1] object-cover"
                />
              </motion.div>
            </ClipReveal>
            <div className="absolute -left-6 top-12 -z-10 h-px w-24 bg-gold-400" />
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="font-accent text-base italic text-bordeaux-500">
                Notre histoire
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-2 font-display text-5xl uppercase leading-[0.92] tracking-tightest text-bordeaux-800 sm:text-6xl">
                L'atelier
                <br />
                <span className="text-gold-600">Crok'it</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-bordeaux-900/75">
                Niché à Selouane, à Casablanca, l'atelier Crok'it est un lieu
                où la pâtisserie se vit comme un geste lent et précis. Chaque
                gâteau, chaque plateau, est façonné à la main : amandes
                effilées, pétales de rose, feuilles d'or, pistache — dans le
                respect des recettes et des saveurs marocaines.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-bordeaux-900/75">
                Vous pouvez aussi venir déguster sur place, dans la chaleur de
                l'atelier, autour d'un thé.
              </p>
            </Reveal>

            <Stagger className="mt-10 grid grid-cols-3 gap-4" stagger={0.1}>
              {stats.map((s) => (
                <StaggerItem key={s.label}>
                  <div className="border-l-2 border-gold-400 pl-3">
                    <p className="font-display text-2xl uppercase text-bordeaux-700 sm:text-3xl">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs font-medium tracking-wide text-bordeaux-900/60">
                      {s.label}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}

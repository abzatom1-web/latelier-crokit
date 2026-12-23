import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Instagram, ChevronDown } from 'lucide-react';

const productImages = [
  {
    src: '/assets/images/99.jpg',
    alt: 'Petites tartes aux fruits rouges de l’Atelier Crok’it',
  },
  {
    src: '/assets/images/88.jpg',
    alt: 'Gâteau artisanal à la pistache de l’Atelier Crok’it',
  },
  {
    src: '/assets/images/999.jpg',
    alt: 'Gâteaux aux fruits secs de l’Atelier Crok’it',
  },
];

const words = ['Fait', 'maison', 'avec', 'amour'];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};

const wordVar = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-cream-50 pt-28 sm:pt-32"
    >
      <div className="pointer-events-none absolute right-8 top-32 h-px w-24 bg-gold-400 sm:right-16 sm:w-40" />

      <div className="relative mx-auto grid min-h-[calc(100svh-7rem)] max-w-7xl items-center gap-12 px-6 pb-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pb-28">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mb-5 flex items-center gap-3"
          >
            <img src="/assets/images/logo-removebg-preview.png" alt="" className="h-14 w-auto object-contain sm:h-16" />
            <span className="max-w-[9rem] border-l border-gold-500/70 pl-3 text-[10px] font-bold uppercase leading-relaxed tracking-[0.18em] text-bordeaux-700/70">La maison des petites séries</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-accent text-lg italic tracking-wide text-bordeaux-500 sm:text-xl"
          >
            Pâtisserie artisanale · Casablanca
            <span className="ml-2 not-italic" aria-hidden="true">❄</span>
          </motion.p>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="visible"
            className="mt-4 font-display text-6xl uppercase leading-[0.9] tracking-tightest text-bordeaux-800 sm:text-8xl"
          >
            {words.map((word, index) => (
              <span key={word} className="mr-3 inline-block overflow-hidden last:mr-0">
                <motion.span variants={wordVar} className="inline-block">
                  {word}
                  {index === 1 && <span className="text-gold-500">.</span>}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-7 max-w-lg text-balance text-base leading-relaxed text-bordeaux-900/75 sm:text-lg"
          >
            Gâteaux Beldi, cookies fourrés et plateaux sucrés
            & salés. Tout est façonné à la main, dans notre atelier de Selouane.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#commande"
              className="inline-flex items-center gap-2.5 rounded-full bg-bordeaux-700 px-6 py-3.5 text-sm font-semibold tracking-wide text-cream-50 transition-all duration-300 hover:bg-bordeaux-800 hover:shadow-lg hover:shadow-bordeaux-900/20"
            >
              Choisir une gourmandise
              <span aria-hidden="true" className="text-base leading-none">🎅</span>
              <ArrowDownRight size={18} strokeWidth={2} />
            </a>
            <a
              href="https://instagram.com/crok.it"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide text-bordeaux-700 transition-colors duration-300 hover:text-gold-600"
            >
              <Instagram size={18} strokeWidth={2} />
              @crok.it
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: imageY }}
          className="relative mx-auto w-full max-w-2xl"
        >
          <div className="grid grid-cols-[1.15fr_0.85fr] gap-4 sm:gap-5">
            <motion.div
              initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.4 }}
              animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-t-[5rem] rounded-b-2xl bg-cream-200 shadow-xl shadow-bordeaux-900/10"
            >
              <motion.img
                src={productImages[0].src}
                alt={productImages[0].alt}
                initial={{ scale: 1.18 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="aspect-[4/5] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </motion.div>
            <div className="grid gap-4 sm:gap-5">
              {productImages.slice(1).map((image, index) => (
                <motion.div
                  key={image.src}
                  initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.4 }}
                  animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
                  transition={{ duration: 1, delay: 0.55 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-t-[3rem] rounded-b-xl bg-cream-200 shadow-lg shadow-bordeaux-900/10"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-5 left-5 rounded-full border border-gold-400/60 bg-cream-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-bordeaux-700 shadow-md sm:left-8"
          >
            Petites séries · fait maison
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#histoire"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 text-bordeaux-700/60"
        aria-label="Descendre"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.22em]">Découvrir</span>
        <ChevronDown size={20} className="animate-bounce" strokeWidth={1.5} />
      </motion.a>

      <motion.div style={{ y: imageY }} className="absolute inset-x-0 bottom-0 overflow-hidden border-t border-bordeaux-900/10 bg-cream-100/60 py-2.5">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap pr-8">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
              {['Gâteaux Beldi', 'Cookies fourrés', 'Briouate & Pastilla', 'Pains & Brioches', 'Plateaux sucrés & salés', 'Desserts sur commande'].map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-bordeaux-700/60">
                  {item}
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold-500/80" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

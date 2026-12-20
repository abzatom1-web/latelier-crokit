import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Creations } from './components/Creations';
import { Snowfall, ChristmasRibbon } from './components/Christmas';
import { ProductShop } from './components/ProductShop';
import { HowItWorks } from './components/HowItWorks';
import { ClientLove } from './components/ClientLove';
import { Location } from './components/Location';
import { Contact, Footer } from './components/Contact';

type DividerTone = 'cream' | 'dark' | 'bordeaux';

const tones: Record<DividerTone, { line: string; diamond: string; glow: string }> = {
  cream: { line: 'bg-gold-500/50', diamond: 'bg-gold-500', glow: 'bg-gold-400/25' },
  dark: { line: 'bg-gold-300/50', diamond: 'bg-gold-300', glow: 'bg-gold-300/25' },
  bordeaux: { line: 'bg-gold-400/50', diamond: 'bg-gold-400', glow: 'bg-gold-300/20' },
};

function SectionTransition({ tone = 'cream' }: { tone?: DividerTone }) {
  const t = tones[tone];
  return (
    <div aria-hidden="true" className="relative flex h-12 items-center justify-center overflow-hidden sm:h-14">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 'all' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute left-1/2 h-px w-[min(80vw,64rem)] max-w-7xl origin-center -translate-x-1/2 ${t.line}`}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: 45 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 45 }}
        viewport={{ once: true, amount: 'all' }}
        transition={{ delay: 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`relative flex h-3.5 w-3.5 items-center justify-center ${t.diamond}`}
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 'all' }}
          transition={{ delay: 0.55, duration: 0.7, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className={`absolute inset-[-0.5rem] rounded-full ${t.glow} blur-sm`}
        />
      </motion.div>
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  useSmoothScroll();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-cream-100 text-bordeaux-900">
      <Snowfall count={44} />
      <Nav />
      <main>
        <Hero />
        <div className="bg-cream-100 pb-4">
          <ChristmasRibbon tone="light" />
        </div>
        <SectionTransition tone="cream" />
        <Story />
        <SectionTransition tone="cream" />
        <Creations />
        <SectionTransition tone="cream" />
        <ProductShop />
        <SectionTransition tone="bordeaux" />
        <HowItWorks />
        <SectionTransition tone="cream" />
        <ClientLove />
        <SectionTransition tone="dark" />
        <Location />
        <SectionTransition tone="bordeaux" />
        <Contact />
      </main>
      <Footer />

      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.55, duration: 0.3 } }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bordeaux-900 text-cream-50"
            role="status"
            aria-label="Chargement de l'Atelier Crok'it"
          >
            <motion.div
              className="absolute inset-x-0 top-0 h-1/2 bg-bordeaux-900"
              exit={{ y: '-100%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="absolute inset-x-0 bottom-0 h-1/2 bg-bordeaux-900"
              exit={{ y: '100%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.img
              src="/assets/images/logo-removebg-preview.png"
              alt="Atelier Crok'it"
              initial={{ opacity: 0, scale: 0.72, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ scale: 1.12, opacity: 0, transition: { duration: 0.4 } }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 h-28 w-auto object-contain sm:h-36"
            />
            <div className="relative z-10 mt-5 h-px w-40 overflow-hidden bg-cream-50/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 1, ease: 'easeInOut' }}
                className="h-full w-full origin-left bg-gold-300"
              />
            </div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="relative z-10 mt-4 text-[10px] font-bold uppercase tracking-[0.28em] text-cream-200/75"
            >
              Fait maison avec amour
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

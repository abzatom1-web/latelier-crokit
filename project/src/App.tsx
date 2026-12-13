import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { ProductShop } from './components/ProductShop';
import { HowItWorks } from './components/HowItWorks';
import { ClientLove } from './components/ClientLove';
import { Location } from './components/Location';
import { Contact, Footer } from './components/Contact';

function SectionTransition() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-10 max-w-7xl px-6 sm:px-8">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-6 right-6 top-1/2 h-px origin-left bg-gold-400/60 sm:left-8 sm:right-8"
      />
      <motion.span
        initial={{ opacity: 0, scale: 0, rotate: 45 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 45 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ delay: 0.35, duration: 0.35 }}
        className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 bg-gold-500"
      />
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  useSmoothScroll();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-cream-100 text-bordeaux-900">
      <Nav />
      <main>
        <Hero />
        <SectionTransition />
        <Story />
        <SectionTransition />
        <ProductShop />
        <SectionTransition />
        <HowItWorks />
        <SectionTransition />
        <ClientLove />
        <SectionTransition />
        <Location />
        <SectionTransition />
        <Contact />
      </main>
      <Footer />

      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bordeaux-900 text-cream-50"
            role="status"
            aria-label="Chargement de l'Atelier Crok'it"
          >
            <motion.img
              src="/assets/images/logo-removebg-preview.png"
              alt="Atelier Crok'it"
              initial={{ opacity: 0, scale: 0.72, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-28 w-auto object-contain sm:h-36"
            />
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="mt-5 h-px w-20 origin-center bg-gold-300"
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="mt-4 text-[10px] font-bold uppercase tracking-[0.28em] text-cream-200/75"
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

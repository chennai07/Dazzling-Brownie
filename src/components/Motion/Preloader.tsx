import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const BRAND_TITLE = 'Dazzling Brownie';

export function Preloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="patisserie-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: '-4%',
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cocoa-950 px-6 text-cream-100"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-caramel-500/15 blur-3xl" />

          {/* Character-by-character logo reveal */}
          <div className="relative overflow-hidden py-1">
            <div className="flex items-center font-serif text-3xl font-semibold tracking-tight sm:text-5xl">
              {BRAND_TITLE.split('').map((char, idx) => {
                const isBrowniePart = idx >= 9;
                return (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.48,
                      delay: 0.04 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      char === ' ' ? 'w-2.5 sm:w-3.5' : ''
                    } ${isBrowniePart ? 'italic text-caramel-400' : 'text-cream-50'}`}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                );
              })}
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.45em' }}
            animate={{ opacity: 1, letterSpacing: '0.28em' }}
            transition={{ duration: 0.65, delay: 0.35, ease: 'easeOut' }}
            className="mt-3 text-[11px] uppercase text-caramel-400/90"
          >
            Artisanal Patisserie
          </motion.p>

          {/* Shimmering caramel hairline progress */}
          <div className="relative mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-cream-200/15">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-gradient-to-r from-caramel-600 via-caramel-400 to-cream-100"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

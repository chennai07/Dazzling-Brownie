import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export function BackToTop() {
  const { isPastThreshold } = useScrollPosition(420);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isPastThreshold && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          whileHover={{ y: -3, scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-cocoa-900 text-cream-100 shadow-luxury-lg border border-caramel-500/40 hover:bg-cocoa-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel-500"
        >
          <ArrowUp className="h-5 w-5 text-caramel-400" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

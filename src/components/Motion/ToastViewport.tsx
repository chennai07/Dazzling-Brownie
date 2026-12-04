import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export function ToastViewport() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed left-4 right-4 top-28 z-[60] flex flex-col items-center gap-2 sm:left-auto sm:right-6 sm:items-end"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-caramel-500/30 bg-cocoa-900 px-4 py-3.5 text-cream-100 shadow-luxury-lg"
          >
            <span className="mt-0.5 shrink-0 text-caramel-400">
              {toast.type === 'success' && <CheckCircle2 className="h-5 w-5" />}
              {toast.type === 'info' && <Info className="h-5 w-5" />}
              {toast.type === 'error' && <AlertCircle className="h-5 w-5 text-rose-300" />}
            </span>
            <div className="flex-1 text-sm">
              <p className="font-medium text-cream-50">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-cocoa-200">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-full p-1 text-cocoa-200 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

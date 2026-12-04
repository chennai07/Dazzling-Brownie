import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { Menu, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Our Story', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { totalItems, toggleCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const cartControls = useAnimationControls();
  const prevTotalRef = useRef(totalItems);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Bounce the bag button whenever items are added
  useEffect(() => {
    if (shouldReduceMotion) {
      prevTotalRef.current = totalItems;
      return;
    }
    if (totalItems > prevTotalRef.current) {
      cartControls.start({
        scale: [1, 1.15, 0.94, 1.05, 1],
        rotate: [0, -5, 4, -2, 0],
        transition: { duration: 0.48, ease: 'easeOut' },
      });
    }
    prevTotalRef.current = totalItems;
  }, [totalItems, cartControls, shouldReduceMotion]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-cocoa-900 px-4 py-2 text-center text-[11px] font-medium tracking-wider text-cream-100 sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-caramel-400" />
          <span>
            Complimentary Chilled Delivery on Orders Above ₹1,999 · Freshly Baked Every Morning
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Primary navigation"
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-cocoa-900/15 bg-cream-100/95 shadow-luxury backdrop-blur-md'
            : 'border-cocoa-900/10 bg-cream-100/85 backdrop-blur-sm'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled ? 'h-16 sm:h-[72px]' : 'h-20'
          }`}
        >
          {/* Mobile menu toggle */}
          <div className="flex items-center lg:hidden">
            <motion.button
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa-900/15 text-cocoa-900 transition hover:bg-cocoa-900/5"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={shouldReduceMotion ? false : { rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={shouldReduceMotion ? false : { rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Brand Logo */}
          <Link
            to="/"
            className="group flex flex-col items-center lg:items-start focus:outline-none"
          >
            <motion.span
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="font-serif text-xl font-semibold tracking-tight text-cocoa-900 sm:text-2xl"
            >
              Dazzling <span className="italic text-caramel-600">Brownie</span>
            </motion.span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-cocoa-600 transition-colors group-hover:text-caramel-700">
              Artisanal Patisserie
            </span>
          </Link>

          {/* Desktop Links with hover underline & active indicator */}
          <div className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative py-1.5 text-sm font-medium transition-colors ${
                    isActive ? 'text-cocoa-900' : 'text-cocoa-700 hover:text-cocoa-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5">
                      {item.label}
                    </span>
                    {/* Hover underline animation */}
                    {!isActive && (
                      <span className="pointer-events-none absolute bottom-0 left-0 right-0 h-0.5 origin-left scale-x-0 rounded-full bg-caramel-500/70 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-caramel-500"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right CTA + Cart Button */}
          <div className="flex items-center gap-3">
            <Link
              to="/menu"
              className="hidden rounded-full border border-cocoa-900/20 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-cocoa-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-cocoa-900 hover:bg-cocoa-900 hover:text-cream-100 sm:inline-flex"
            >
              Order Cakes
            </Link>

            <motion.button
              type="button"
              onClick={toggleCart}
              animate={cartControls}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.93 }}
              aria-label={`Open shopping bag with ${totalItems} items`}
              className="relative flex h-11 items-center gap-2 rounded-full bg-cocoa-900 px-4 text-cream-100 shadow-luxury transition hover:bg-cocoa-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel-500"
            >
              <ShoppingBag className="h-4 w-4 text-caramel-400" />
              <span className="hidden text-xs font-medium sm:inline">Bag</span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={totalItems}
                  initial={shouldReduceMotion ? false : { scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 18 }}
                  className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-caramel-500 px-1.5 text-[11px] font-semibold text-cocoa-950"
                >
                  {totalItems}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-cocoa-900/10 bg-cream-100 lg:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-5">
                {NAV_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, x: -8 }}
                    transition={{ delay: idx * 0.05, duration: 0.25 }}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 text-base font-medium transition ${
                          isActive
                            ? 'bg-cocoa-900 text-cream-100'
                            : 'text-cocoa-800 hover:bg-cream-200'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22 }}
                >
                  <Link
                    to="/menu"
                    className="mt-3 flex items-center justify-center rounded-full bg-caramel-500 px-5 py-3 text-sm font-semibold text-cocoa-950 transition active:scale-95"
                  >
                    Explore Full Patisserie Menu
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

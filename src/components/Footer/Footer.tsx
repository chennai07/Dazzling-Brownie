import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Instagram, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { Reveal } from '../Motion/Reveal';

export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="bg-cocoa-950 text-cream-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <Reveal delay={0} className="space-y-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-cream-50">
                Dazzling <span className="italic text-caramel-400">Brownie</span>
              </h2>
              <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-caramel-400/90">
                Artisanal Chocolate Patisserie
              </p>
            </div>
            <p className="text-sm leading-relaxed text-cocoa-200/80">
              Handcrafted in small batches using 70% Belgian dark couverture, cultured butter, and
              slow-simmered sea salt caramel. Baked fresh daily for moments worth savouring.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Dazzling Brownie on Instagram"
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.08 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-200/15 text-cream-200 transition-colors hover:border-caramel-400 hover:bg-caramel-500 hover:text-cocoa-950"
              >
                <Instagram className="h-4 w-4" />
              </motion.a>
              <motion.a
                href="mailto:concierge@dazzlingbrownie.in"
                aria-label="Email Dazzling Brownie"
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.08 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-200/15 text-cream-200 transition-colors hover:border-caramel-400 hover:bg-caramel-500 hover:text-cocoa-950"
              >
                <Mail className="h-4 w-4" />
              </motion.a>
            </div>
          </Reveal>

          {/* Navigation */}
          <Reveal delay={0.07}>
            <h3 className="font-serif text-base font-semibold text-cream-50">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-cocoa-200/85">
              <li>
                <Link to="/" className="inline-block transition hover:translate-x-1 hover:text-caramel-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="inline-block transition hover:translate-x-1 hover:text-caramel-400">
                  Patisserie Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-block transition hover:translate-x-1 hover:text-caramel-400">
                  Our Story &amp; Craft
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block transition hover:translate-x-1 hover:text-caramel-400">
                  Bespoke Orders &amp; Contact
                </Link>
              </li>
            </ul>
          </Reveal>

          {/* Categories */}
          <Reveal delay={0.14}>
            <h3 className="font-serif text-base font-semibold text-cream-50">Collections</h3>
            <ul className="mt-4 space-y-3 text-sm text-cocoa-200/85">
              <li>
                <Link
                  to="/menu?category=Signature%20Cakes"
                  className="inline-block transition hover:translate-x-1 hover:text-caramel-400"
                >
                  Signature Cakes
                </Link>
              </li>
              <li>
                <Link
                  to="/menu?category=Artisan%20Brownies"
                  className="inline-block transition hover:translate-x-1 hover:text-caramel-400"
                >
                  Artisan Brownies
                </Link>
              </li>
              <li>
                <Link
                  to="/menu?category=Entremets%20%26%20Tarts"
                  className="inline-block transition hover:translate-x-1 hover:text-caramel-400"
                >
                  Entremets &amp; Tarts
                </Link>
              </li>
              <li>
                <Link
                  to="/menu?category=Celebration%20Boxes"
                  className="inline-block transition hover:translate-x-1 hover:text-caramel-400"
                >
                  Celebration Gift Boxes
                </Link>
              </li>
            </ul>
          </Reveal>

          {/* Atelier Info */}
          <Reveal delay={0.21}>
            <h3 className="font-serif text-base font-semibold text-cream-50">Flagship Atelier</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-cocoa-200/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel-400" />
                <span>Thirumurugan Nagar Second Street, Old Pallavaram, Chennai 600117</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-caramel-400" />
                <a href="tel:+919940594742" className="transition hover:text-caramel-400">
                  +91 99405 94742
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-caramel-400" />
                <span>Tue – Sun: 9:30 AM – 9:30 PM</span>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream-200/10 pb-8 pt-8 text-xs text-cocoa-200/70 sm:flex-row sm:pb-0 sm:pr-14">
            <p>© {new Date().getFullYear()} Dazzling Brownie Patisserie. All rights reserved.</p>
            <p>Handcrafted with single-origin cacao &amp; caramel gold artistry.</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Heart,
  Instagram,
  Leaf,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { Hero } from '../../components/Hero/Hero';
import { Reveal, PageTransition, ParallaxFrame } from '../../components/Motion/Reveal';
import { ProductGrid } from '../../components/ProductGrid/ProductGrid';
import { LuxuryButton } from '../../components/Buttons/LuxuryButton';
import {
  ATELIER_IMAGE,
  INSTAGRAM_GALLERY,
  PRODUCTS,
  TESTIMONIALS,
} from '../../data/bakeryData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useToast } from '../../context/ToastContext';

const WHY_CHOOSE_US = [
  {
    icon: Award,
    title: '70% Belgian Couverture',
    description:
      'We temper real single-origin Belgian dark chocolate and pure cocoa butter—never compound substitutes.',
  },
  {
    icon: Sparkles,
    title: 'Baked Fresh Every Dawn',
    description:
      'Every cake sponge, praline crunch, and brownie tray is baked in small morning batches for peak texture.',
  },
  {
    icon: Leaf,
    title: '100% Eggless Craft',
    description:
      'Our signature eggless recipes mirror classic French pastry richness without compromising crumb or lift.',
  },
  {
    icon: Truck,
    title: 'Chilled Atelier Delivery',
    description:
      'Hand-delivered in temperature-controlled boxes so mirror glazes and buttercreams arrive pristine.',
  },
];

export function HomePage() {
  useDocumentTitle(
    'Dazzling Brownie | Artisanal Luxury Cakes & Chocolate Patisserie',
    'Discover handcrafted Belgian chocolate cakes, salted caramel brownies, and bespoke patisserie by Dazzling Brownie.'
  );

  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 6);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
    showToast({
      type: 'success',
      title: 'Welcome to the Atelier Circle',
      description: 'You will receive seasonal menu previews and complimentary tasting invites.',
    });
  };

  return (
    <PageTransition>
      <Hero />

      {/* Featured Cake Collection */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
                Curated Collection
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">
                Featured Patisserie Creations
              </h2>
            </div>
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 text-sm font-medium text-cocoa-900 transition hover:text-caramel-700"
            >
              <span>View All 9 Creations</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10">
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* About Our Bakery Editorial Split */}
      <section className="bg-cocoa-900 py-20 text-cream-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal variant="clip-image" className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[2rem] border border-cream-200/15 shadow-luxury-lg">
                <ParallaxFrame speed={22}>
                  <img
                    src={ATELIER_IMAGE}
                    alt="Pastry chef dusting dark Valrhona cocoa powder over freshly baked brownies"
                    loading="lazy"
                    className="aspect-[4/3.6] w-full scale-110 object-cover"
                  />
                </ParallaxFrame>
                <div className="absolute bottom-5 left-5 rounded-2xl border border-cream-200/20 bg-cocoa-950/85 px-5 py-3 backdrop-blur-md">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-caramel-400">
                    Chennai Atelier · Est. 2019
                  </p>
                  <p className="mt-0.5 font-serif text-lg text-cream-50">
                    Hand-tempered every morning
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-400">
                Our Philosophy
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-cream-50 sm:text-4xl">
                Where Parisian Technique Meets Warm Indian Hospitality.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-cocoa-200">
                Dazzling Brownie began with a singular obsession: crafting chocolate desserts that
                balance profound cacao depth with feather-light textures. Inside our Old Pallavaram
                patisserie kitchen, copper kettles simmer burnt-butter caramel alongside freshly
                pulled Chikmagalur espresso and roasted Piedmont hazelnuts.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-cream-200/10 bg-cocoa-800/60 p-4">
                  <ShieldCheck className="h-5 w-5 text-caramel-400" />
                  <h3 className="mt-2 font-serif text-base font-semibold text-cream-50">
                    Zero Artificial Premixes
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-cocoa-200">
                    Every sponge, praline paste, and berry compote is built from scratch.
                  </p>
                </div>
                <div className="rounded-2xl border border-cream-200/10 bg-cocoa-800/60 p-4">
                  <Sparkles className="h-5 w-5 text-caramel-400" />
                  <h3 className="mt-2 font-serif text-base font-semibold text-cream-50">
                    Bespoke Gifting
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-cocoa-200">
                    Signature keepsake boxes tied in satin ribbon for milestone celebrations.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link to="/about">
                  <LuxuryButton variant="caramel" size="lg">
                    <span>Read Our Full Story</span>
                    <ArrowRight className="h-4 w-4" />
                  </LuxuryButton>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Best-Selling Products */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
              Most Loved
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">
              Best-Selling Signatures
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cocoa-600 sm:text-base">
              From molten sea-salt caramel brownies to celebration tortes, explore the creations our
              patrons reorder every week.
            </p>
          </div>
        </Reveal>

        <div className="mt-12">
          <ProductGrid products={bestSellers} />
        </div>

        <div className="mt-12 text-center">
          <Link to="/menu">
            <LuxuryButton variant="outline" size="lg">
              <span>Explore Complete Menu</span>
              <ArrowRight className="h-4 w-4" />
            </LuxuryButton>
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-y border-cocoa-900/10 bg-cream-200/55 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
                The Dazzling Standard
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">
                Why Discerning Palates Choose Us
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl border border-cocoa-900/10 bg-cream-50 p-7 shadow-sm transition-shadow hover:shadow-luxury">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cocoa-900 text-caramel-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-cocoa-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-cocoa-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
              Patron Love
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">
              Words From Our Celebrations
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.1}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-cocoa-900/10 bg-cream-50 p-7 shadow-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="h-4 w-4 fill-caramel-500 text-caramel-500"
                        />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-caramel-500/40" />
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-cocoa-800">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-cocoa-900/10 pt-4">
                  <p className="font-serif text-base font-semibold text-cocoa-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-cocoa-600">
                    {item.location} · {item.occasion}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-caramel-700">
                    Ordered: {item.orderedItem}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="bg-cream-200/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
                  @DazzlingBrownie.In
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">
                  Fresh From Our Patisserie Feed
                </h2>
              </div>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cocoa-900/20 bg-cream-50 px-5 py-2.5 text-xs font-medium text-cocoa-900 transition hover:border-cocoa-900 hover:bg-cocoa-900 hover:text-cream-100"
              >
                <Instagram className="h-4 w-4 text-caramel-600" />
                <span>Follow on Instagram</span>
              </a>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_GALLERY.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.05}>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block overflow-hidden rounded-2xl bg-cream-200"
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between bg-cocoa-950/65 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex items-center gap-1 self-end rounded-full bg-white/15 px-2.5 py-1 text-[11px] text-white backdrop-blur-sm">
                      <Heart className="h-3 w-3 fill-caramel-400 text-caramel-400 transition-transform duration-300 group-hover:scale-125" />
                      <span>{post.likes}</span>
                    </div>
                    <p className="line-clamp-3 text-[11px] leading-snug text-cream-100">
                      {post.caption}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-cocoa-900 px-6 py-14 text-center text-cream-100 shadow-luxury-lg sm:px-12 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-caramel-500/20 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-400">
                Atelier Tasting Club
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-cream-50 sm:text-4xl">
                Receive Seasonal Drops &amp; 10% Off Your First Box
              </h2>
              <p className="mt-3 text-sm text-cocoa-200 sm:text-base">
                Join our private list for limited-edition single-origin brownie releases, festive
                gifting previews, and tasting invitations.
              </p>

              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-full border border-caramel-400/40 bg-cocoa-800 px-6 py-3 text-sm font-medium text-cream-50"
                >
                  <CheckCircle2 className="h-5 w-5 text-caramel-400" />
                  <span>Thank you for subscribing! Watch your inbox for our welcome note.</span>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="Enter your email address"
                    className="h-12 flex-1 rounded-full border border-cream-200/20 bg-cocoa-950/60 px-5 text-sm text-cream-50 placeholder:text-cocoa-200/60 focus:border-caramel-400 focus:outline-none"
                  />
                  <LuxuryButton type="submit" variant="caramel" size="md" className="h-12 px-7">
                    Join Club
                  </LuxuryButton>
                </form>
              )}
              {emailError && (
                <p className="mt-2.5 text-xs text-rose-300" role="alert">
                  {emailError}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}

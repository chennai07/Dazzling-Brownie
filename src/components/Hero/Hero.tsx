import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, Sparkles, Star } from 'lucide-react';
import { HERO_IMAGE } from '../../data/bakeryData';
import { LuxuryButton } from '../Buttons/LuxuryButton';

gsap.registerPlugin(ScrollTrigger);

interface HeadingSegment {
  text: string;
  accent?: boolean;
}

const HEADING_SEGMENTS: HeadingSegment[] = [
  { text: 'Velvet Cacao, ' },
  { text: 'Caramel Gold', accent: true },
  { text: ' & Timeless Craft.' },
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxImageRef = useRef<HTMLDivElement>(null);
  const parallaxBadgeRef = useRef<HTMLDivElement>(null);
  const parallaxGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      if (parallaxImageRef.current) {
        gsap.to(parallaxImageRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (parallaxBadgeRef.current) {
        gsap.to(parallaxBadgeRef.current, {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (parallaxGlowRef.current) {
        gsap.to(parallaxGlowRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  // Precompute character offsets for seamless stagger across segments
  let runningCharIndex = 0;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-cream-100 via-cream-100 to-cream-200/70"
    >
      {/* Subtle decorative warm glow with floating + parallax */}
      <div
        ref={parallaxGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 will-change-transform"
      >
        <div className="h-96 w-96 rounded-full bg-caramel-400/15 blur-3xl animate-float-slow" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-cocoa-700/10 blur-3xl animate-float-slow"
      />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-14 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-caramel-500/35 bg-cream-50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-cocoa-800 shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-caramel-600" />
              <span>Small-Batch Chocolate Patisserie</span>
            </motion.div>

            {/* Character-by-character Heading Reveal */}
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-cocoa-900 sm:text-5xl lg:text-6xl">
              {shouldReduceMotion ? (
                <>
                  Velvet Cacao, <span className="italic text-caramel-600">Caramel Gold</span> &amp;
                  Timeless Craft.
                </>
              ) : (
                HEADING_SEGMENTS.map((segment, segIdx) => {
                  const words = segment.text.split(/(\s+)/);
                  return (
                    <span
                      key={segIdx}
                      className={segment.accent ? 'italic text-caramel-600' : undefined}
                    >
                      {words.map((word, wIdx) => {
                        if (/^\s+$/.test(word)) {
                          runningCharIndex += word.length;
                          return <span key={`ws-${segIdx}-${wIdx}`}> </span>;
                        }

                        const chars = Array.from(word);
                        return (
                          <span
                            key={`word-${segIdx}-${wIdx}`}
                            className="inline-block whitespace-nowrap align-bottom"
                          >
                            {chars.map((char, cIdx) => {
                              const charDelay = 0.08 + runningCharIndex * 0.018;
                              runningCharIndex += 1;
                              return (
                                <span
                                  key={`char-${segIdx}-${wIdx}-${cIdx}`}
                                  className="inline-block overflow-hidden py-0.5 align-bottom"
                                >
                                  <motion.span
                                    initial={{ y: '115%', opacity: 0 }}
                                    animate={{ y: '0%', opacity: 1 }}
                                    transition={{
                                      duration: 0.52,
                                      delay: Math.min(charDelay, 0.72),
                                      ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="inline-block will-change-transform"
                                  >
                                    {char}
                                  </motion.span>
                                </span>
                              );
                            })}
                          </span>
                        );
                      })}
                    </span>
                  );
                })
              )}
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-cocoa-700 sm:text-lg"
            >
              Experience handcrafted Belgian couverture cakes, crackle-top fudge brownies, and
              sculpted entremets baked fresh every dawn in our Chennai atelier.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link to="/menu">
                <LuxuryButton variant="primary" size="lg">
                  <span>Explore Patisserie Menu</span>
                  <ArrowRight className="h-4 w-4 text-caramel-400" />
                </LuxuryButton>
              </Link>
              <Link to="/about">
                <LuxuryButton variant="outline" size="lg">
                  Our Craft &amp; Story
                </LuxuryButton>
              </Link>
            </motion.div>

            {/* Editorial Metrics */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-cocoa-900/10 pt-7"
            >
              <div>
                <p className="font-serif text-2xl font-semibold text-cocoa-900 sm:text-3xl">
                  70%
                </p>
                <p className="mt-1 text-xs text-cocoa-600">Belgian Dark Couverture</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-cocoa-900 sm:text-3xl">
                  4.9★
                </p>
                <p className="mt-1 text-xs text-cocoa-600">1,400+ Verified Reviews</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-cocoa-900 sm:text-3xl">
                  100%
                </p>
                <p className="mt-1 text-xs text-cocoa-600">Eggless Options Available</p>
              </div>
            </motion.div>
          </div>

          {/* Hero Photography Frame with GSAP Parallax + Clip Reveal + Zoom */}
          <div className="relative lg:col-span-6">
            <div ref={parallaxImageRef} className="relative mx-auto max-w-lg will-change-transform lg:max-w-none">
              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0.3, clipPath: 'inset(8% 4% 8% 4% round 2rem)', scale: 0.96 }
                }
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 2rem)', scale: 1 }}
                transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[2rem] border border-cocoa-900/10 bg-cream-200 shadow-luxury-lg"
              >
                <motion.img
                  src={HERO_IMAGE}
                  alt="Dazzling Brownie Roasted Hazelnut Praline Chocolate Entremet with mirror glaze"
                  className="aspect-[4/4.3] w-full object-cover will-change-transform"
                  initial={shouldReduceMotion ? false : { scale: 1.14 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa-950/35 via-transparent to-transparent" />
              </motion.div>

              {/* Floating Editorial Card (outer GSAP parallax, inner Framer entrance + CSS float) */}
              <div
                ref={parallaxBadgeRef}
                className="absolute -bottom-5 left-4 right-4 will-change-transform sm:left-6 sm:right-auto sm:w-72"
              >
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-cocoa-900/10 bg-cream-50/95 p-4 shadow-luxury backdrop-blur-md animate-float-badge"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1 text-caramel-600">
                        <Award className="h-4 w-4" />
                        <span className="text-[11px] font-semibold uppercase tracking-wider">
                          Chef&apos;s Signature
                        </span>
                      </div>
                      <p className="mt-1 font-serif text-base font-semibold text-cocoa-900">
                        Hazelnut Praline Entremet
                      </p>
                      <p className="mt-0.5 text-xs text-cocoa-600">
                        Piedmont praline · Crisp feuilletine
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-cocoa-900 px-2.5 py-1 text-xs font-medium text-cream-100">
                      <Star className="h-3 w-3 fill-caramel-400 text-caramel-400" />
                      <span>4.9</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

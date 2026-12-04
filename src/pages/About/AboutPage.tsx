import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flame, HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import { ATELIER_IMAGE } from '../../data/bakeryData';
import { PageTransition, ParallaxFrame, Reveal } from '../../components/Motion/Reveal';
import { LuxuryButton } from '../../components/Buttons/LuxuryButton';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const INGREDIENTS = [
  {
    origin: 'Belgium & Ivory Coast',
    title: '70% Single-Origin Couverture',
    detail:
      'High-cocoa-butter couverture with deep roasted cacao nib notes, red fruit acidity, and zero palm oil.',
  },
  {
    origin: 'Piedmont, Italy',
    title: 'IGP Roasted Hazelnuts',
    detail:
      'Slow-roasted in small copper pans and stone-ground in-house into silk praline paste and crunch.',
  },
  {
    origin: 'Chikmagalur, Karnataka',
    title: 'High-Altitude Arabica Roast',
    detail:
      'Freshly pulled espresso shots infuse our Opera tortes and dark brownies with velvety aromatic depth.',
  },
  {
    origin: 'Normandy & Nilgiris',
    title: 'Cultured Pastry Butter & Cream',
    detail:
      'Rich 82% butterfat cultured butter creates flaky sablé shells, glossy caramels, and delicate sponge crumbs.',
  },
];

const BAKING_PROCESS = [
  {
    step: '01',
    title: 'Precision Tempering & Infusions',
    description:
      'Every morning at 5:30 AM, our chocolatiers temper Belgian dark chocolate over marble slabs while Madagascar vanilla beans steep in heavy cream.',
  },
  {
    step: '02',
    title: 'Small-Batch Hearth Baking',
    description:
      'Brownies and sponges are baked in calibrated deck ovens in trays of 12—ensuring paper-thin crackle tops and tender, moist centers.',
  },
  {
    step: '03',
    title: 'Mirror Glaze & Gold Finishing',
    description:
      'Entremets rest overnight for flavour marriage before receiving a warm mirror glaze, roasted nut praline crown, and delicate 24k gold leaf.',
  },
];

const BRAND_VALUES = [
  {
    icon: Award,
    title: 'Uncompromising Provenance',
    description:
      'We publish every primary ingredient and bake strictly without artificial essences, shortening, or stabilizers.',
  },
  {
    icon: Flame,
    title: 'Craft Over Speed',
    description:
      'From 72-hour ganache resting to hand-caramelized sugar, patience is our most treasured kitchen tool.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm Celebration Care',
    description:
      'Whether it is a midnight birthday surprise or 100 corporate hampers, every ribbon is tied with intention.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    'Our Story & Craft | Dazzling Brownie',
    'Discover the story, single-origin ingredients, and three-stage artisanal patisserie process behind Dazzling Brownie.'
  );

  return (
    <PageTransition>
      {/* Hero Story */}
      <section className="border-b border-cocoa-900/10 bg-cream-200/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
                Est. 2019 · Old Pallavaram, Chennai
              </p>
              <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-cocoa-900 sm:text-5xl">
                Born From Midnight Cocoa Trials &amp; Warm Brass Kettles.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-cocoa-700">
                Dazzling Brownie began as a boutique dessert studio dedicated to elevating the humble
                chocolate brownie and celebration cake into gallery-worthy patisserie. Today, our
                atelier brings together classically trained pastry chefs, single-origin cacao, and
                beloved Indian flavour accents like Chikmagalur coffee and Mahabaleshwar berries.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/menu">
                  <LuxuryButton variant="primary" size="lg">
                    <span>Explore Our Creations</span>
                    <ArrowRight className="h-4 w-4 text-caramel-400" />
                  </LuxuryButton>
                </Link>
                <Link to="/contact">
                  <LuxuryButton variant="outline" size="lg">
                    Visit the Atelier
                  </LuxuryButton>
                </Link>
              </div>
            </Reveal>

            <Reveal variant="clip-image" delay={0.12} className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-cocoa-900/10 shadow-luxury-lg">
                <ParallaxFrame speed={20}>
                  <img
                    src={ATELIER_IMAGE}
                    alt="Artisan chocolatier dusting cocoa over freshly baked brownies at Dazzling Brownie"
                    className="aspect-[4/3.6] w-full scale-110 object-cover"
                  />
                </ParallaxFrame>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Ingredients */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
              Pure Provenance
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">
              Our Signature Ingredients
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cocoa-600 sm:text-base">
              Exceptional patisserie begins long before the oven is lit. Every ingredient is tasted,
              sourced, and balanced in-house.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INGREDIENTS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-cocoa-900/10 bg-cream-50 p-7 shadow-sm">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-200 px-3 py-1 text-[11px] font-medium text-caramel-700">
                    <Leaf className="h-3 w-3" />
                    {item.origin}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-cocoa-900">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-cocoa-600">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Our Baking Process */}
      <section className="bg-cocoa-900 py-20 text-cream-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-400">
                From Bean To Ribbon
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-cream-50 sm:text-4xl">
                Our Three-Stage Baking Process
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {BAKING_PROCESS.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.1}>
                <div className="h-full rounded-3xl border border-cream-200/15 bg-cocoa-800/70 p-8">
                  <span className="font-serif text-4xl font-semibold text-caramel-400">
                    {stage.step}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-cream-50">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cocoa-200">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
              What Guides Us
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">
              Our Brand Values
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BRAND_VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <Reveal key={val.title} delay={idx * 0.08}>
                <div className="h-full rounded-3xl border border-cocoa-900/10 bg-cream-50 p-8 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-caramel-500/15 text-caramel-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-cocoa-900">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cocoa-600">{val.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl border border-caramel-500/30 bg-cream-200/70 p-8 sm:flex-row sm:px-10">
            <div className="flex items-start gap-4">
              <Sparkles className="mt-1 h-6 w-6 shrink-0 text-caramel-600" />
              <div>
                <h3 className="font-serif text-2xl font-semibold text-cocoa-900">
                  Planning a Custom Celebration Cake?
                </h3>
                <p className="mt-1 text-sm text-cocoa-700">
                  Speak with our pastry concierge for multi-tier cakes and curated gifting hampers.
                </p>
              </div>
            </div>
            <Link to="/contact" className="shrink-0">
              <LuxuryButton variant="primary" size="md">
                Get in Touch
              </LuxuryButton>
            </Link>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../../data/bakeryData';
import { formatINR, clampQuantity } from '../../utils/format';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { LuxuryButton } from '../../components/Buttons/LuxuryButton';
import { PageTransition, Reveal } from '../../components/Motion/Reveal';
import { ProductGrid } from '../../components/ProductGrid/ProductGrid';

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const { addToCart, openCart } = useCart();
  const { showToast } = useToast();
  const shouldReduceMotion = useReducedMotion();

  const [quantity, setQuantity] = useState(1);
  const [isEggless, setIsEggless] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setIsEggless(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  useDocumentTitle(
    product ? `${product.name} | Dazzling Brownie` : 'Creation Not Found | Dazzling Brownie',
    product?.description
  );

  if (!product) {
    return (
      <PageTransition>
        <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center">
          <h1 className="font-serif text-4xl font-semibold text-cocoa-900">
            Creation Not Found
          </h1>
          <p className="mt-3 text-sm text-cocoa-600">
            This seasonal patisserie item may have moved or sold out for the day.
          </p>
          <Link to="/menu" className="mt-8">
            <LuxuryButton variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Menu</span>
            </LuxuryButton>
          </Link>
        </section>
      </PageTransition>
    );
  }

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const sameCategoryA = a.category === product.category ? 1 : 0;
      const sameCategoryB = b.category === product.category ? 1 : 0;
      return sameCategoryB - sameCategoryA;
    })
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity, product.egglessAvailable ? isEggless : false);
    showToast({
      type: 'success',
      title: `Added ${quantity} × ${product.name}`,
      description: `${
        product.egglessAvailable && isEggless ? 'Eggless · ' : ''
      }${formatINR(product.price * quantity)} added to your bag.`,
    });
    openCart();
  };

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-cocoa-600">
          <Link to="/" className="hover:text-cocoa-900">
            Home
          </Link>
          <span>/</span>
          <Link to="/menu" className="hover:text-cocoa-900">
            Menu
          </Link>
          <span>/</span>
          <span className="font-medium text-cocoa-900">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Large Product Image */}
          <div className="lg:col-span-6">
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0.4, clipPath: 'inset(8% 0% 8% 0% round 2rem)', scale: 0.97 }
              }
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 2rem)', scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[2rem] border border-cocoa-900/10 bg-cream-200 shadow-luxury"
            >
              <motion.img
                src={product.image}
                alt={product.name}
                initial={shouldReduceMotion ? false : { scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="aspect-[4/4.2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {product.badge && (
                <span className="absolute left-5 top-5 rounded-full bg-cocoa-900/90 px-4 py-1.5 text-xs font-medium tracking-wide text-cream-100 backdrop-blur-sm">
                  {product.badge}
                </span>
              )}
            </motion.div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-caramel-600">
              <span>{product.category}</span>
              <span className="text-cocoa-400">•</span>
              <span className="text-cocoa-700">{product.weight}</span>
              <span className="text-cocoa-400">•</span>
              <span className="text-cocoa-700">{product.servings}</span>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-cocoa-900 sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-1.5 rounded-full bg-cream-200 px-3 py-1 text-xs font-medium text-cocoa-900">
                <Star className="h-3.5 w-3.5 fill-caramel-500 text-caramel-500" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-cocoa-600">({product.reviewCount} reviews)</span>
              </div>
              {product.egglessAvailable && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800">
                  <Leaf className="h-3.5 w-3.5" />
                  Eggless Recipe Available
                </span>
              )}
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-cocoa-500 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              <span className="text-xs text-cocoa-600">Inclusive of all taxes</span>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-cocoa-700 sm:text-base">
              {product.description}
            </p>

            {/* Tasting Notes */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-600">
                Tasting Profile
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="rounded-full border border-caramel-500/35 bg-cream-50 px-3.5 py-1.5 text-xs font-medium text-cocoa-800"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Eggless Toggle */}
            {product.egglessAvailable && (
              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-600">
                  Preparation Style
                </p>
                <div className="mt-2.5 inline-flex rounded-full border border-cocoa-900/15 bg-cream-50 p-1">
                  <button
                    type="button"
                    onClick={() => setIsEggless(false)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      !isEggless
                        ? 'bg-cocoa-900 text-cream-100'
                        : 'text-cocoa-700 hover:text-cocoa-900'
                    }`}
                  >
                    Classic Patisserie
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEggless(true)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition ${
                      isEggless
                        ? 'bg-cocoa-900 text-cream-100'
                        : 'text-cocoa-700 hover:text-cocoa-900'
                    }`}
                  >
                    {isEggless && <Check className="h-3.5 w-3.5 text-caramel-400" />}
                    <span>100% Eggless</span>
                  </button>
                </div>
              </div>
            )}

            {/* Quantity Selector + Add to Cart */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="inline-flex h-12 items-center rounded-full border border-cocoa-900/20 bg-cream-50 px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => clampQuantity(q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-cocoa-900 transition hover:bg-cream-200"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold text-cocoa-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => clampQuantity(q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-cocoa-900 transition hover:bg-cream-200"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <LuxuryButton
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                className="flex-1 sm:flex-none sm:min-w-[240px]"
              >
                <ShoppingBag className="h-4 w-4 text-caramel-400" />
                <span>Add to Bag · {formatINR(product.price * quantity)}</span>
              </LuxuryButton>
            </div>

            {/* Ingredients & Care */}
            <div className="mt-9 grid gap-4 rounded-3xl border border-cocoa-900/10 bg-cream-50 p-5 sm:grid-cols-2">
              <div>
                <h2 className="flex items-center gap-1.5 font-serif text-base font-semibold text-cocoa-900">
                  <Sparkles className="h-4 w-4 text-caramel-600" />
                  <span>Key Ingredients</span>
                </h2>
                <ul className="mt-2.5 space-y-1 text-xs text-cocoa-700">
                  {product.ingredients.map((ing) => (
                    <li key={ing}>• {ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="flex items-center gap-1.5 font-serif text-base font-semibold text-cocoa-900">
                  <ShieldCheck className="h-4 w-4 text-caramel-600" />
                  <span>Allergens &amp; Storage</span>
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-cocoa-700">
                  Contains: {product.allergens.join(', ')}. Keep refrigerated at 4°C; bring to
                  ambient temperature 20 minutes prior to slicing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-24 border-t border-cocoa-900/10 pt-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
                  Complete Your Table
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900">
                  Pair With These Signatures
                </h2>
              </div>
              <Link
                to="/menu"
                className="text-sm font-medium text-cocoa-900 underline-offset-4 hover:text-caramel-700 hover:underline"
              >
                Explore Full Menu
              </Link>
            </div>
          </Reveal>

          <div className="mt-10">
            <ProductGrid products={relatedProducts} />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

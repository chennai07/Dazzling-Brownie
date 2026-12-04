import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { Product } from '../../types';
import { formatINR } from '../../utils/format';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  const [justAdded, setJustAdded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [heartBurst, setHeartBurst] = useState(false);

  // Subtle 3D tilt motion values
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-relY * 7);
    rawRotateY.set(relX * 7);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, false);
    setJustAdded(true);
    showToast({
      type: 'success',
      title: `Added ${product.name}`,
      description: `${product.weight} · ${formatINR(product.price)} added to your bag.`,
    });
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleToggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = !isLiked;
    setIsLiked(next);
    if (next && !shouldReduceMotion) {
      setHeartBurst(true);
      window.setTimeout(() => setHeartBurst(false), 560);
    }
    showToast({
      type: 'info',
      title: next ? 'Saved to Favourites' : 'Removed from Favourites',
      description: product.name,
    });
  };

  return (
    <motion.article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      variants={{
        hidden: { opacity: 0, y: 26 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.55,
            delay: Math.min(index * 0.06, 0.32),
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-cocoa-900/10 bg-cream-50 shadow-sm transition-shadow duration-300 will-change-transform hover:shadow-luxury"
    >
      <Link
        to={`/product/${product.slug}`}
        className="relative block overflow-hidden bg-cream-200"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="aspect-[4/4.2] w-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-105"
        />

        {/* Top Left Badges */}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
          {product.badge && (
            <span className="rounded-full bg-cocoa-900/90 px-3 py-1 text-[11px] font-medium tracking-wide text-cream-100 backdrop-blur-sm">
              {product.badge}
            </span>
          )}
          {product.egglessAvailable && (
            <span className="rounded-full bg-cream-50/90 px-2.5 py-1 text-[10px] font-medium text-cocoa-800 backdrop-blur-sm">
              Eggless Opt.
            </span>
          )}
        </div>

        {/* Animated Heart Button */}
        <motion.button
          type="button"
          onClick={handleToggleLike}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.85 }}
          aria-label={isLiked ? `Remove ${product.name} from favourites` : `Save ${product.name} to favourites`}
          aria-pressed={isLiked}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream-50/90 text-cocoa-800 shadow-sm backdrop-blur-sm transition-colors hover:bg-cream-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel-500"
        >
          {heartBurst && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-rose-500 animate-heart-burst"
            />
          )}
          <motion.span
            key={isLiked ? 'liked' : 'unliked'}
            initial={shouldReduceMotion ? false : { scale: 0.65 }}
            animate={{ scale: isLiked ? [1, 1.35, 1] : 1 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                isLiked ? 'fill-rose-500 text-rose-500' : 'text-cocoa-700'
              }`}
            />
          </motion.span>
        </motion.button>

        {/* Rating Pill */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-cream-50/90 px-2.5 py-1 text-xs font-medium text-cocoa-900 shadow-sm backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-caramel-500 text-caramel-500" />
          <span>{product.rating.toFixed(1)}</span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-caramel-600">
          <span>{product.category}</span>
          <span className="text-cocoa-500">{product.weight}</span>
        </div>

        <Link to={`/product/${product.slug}`} className="mt-2 block">
          <h3 className="font-serif text-xl font-semibold leading-snug text-cocoa-900 transition-colors group-hover:text-caramel-700">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-cocoa-600">
          {product.subtitle}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-cocoa-900/10 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-semibold text-cocoa-900">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-cocoa-500 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <motion.button
            type="button"
            onClick={handleQuickAdd}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            aria-label={`Add ${product.name} to bag`}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel-500 ${
              justAdded
                ? 'bg-caramel-500 text-cocoa-950 shadow-sm'
                : 'bg-cocoa-900 text-cream-100 hover:bg-cocoa-800'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Plus className="h-3.5 w-3.5 text-caramel-400" />
                  <span>Add to Bag</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

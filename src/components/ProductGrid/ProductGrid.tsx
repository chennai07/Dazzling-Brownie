import { motion, useReducedMotion } from 'framer-motion';
import { CakeSlice } from 'lucide-react';
import { Product } from '../../types';
import { ProductCard } from '../ProductCard/ProductCard';
import { LuxuryButton } from '../Buttons/LuxuryButton';

interface ProductGridProps {
  products: Product[];
  onResetFilters?: () => void;
}

export function ProductGrid({ products, onResetFilters }: ProductGridProps) {
  const shouldReduceMotion = useReducedMotion();

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-cocoa-900/20 bg-cream-50 px-6 py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream-200 text-caramel-600">
          <CakeSlice className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-cocoa-900">
          No matching creations found
        </h3>
        <p className="mt-2 max-w-md text-sm text-cocoa-600">
          Try clearing your search or switching patisserie categories to explore our full freshly
          baked collection.
        </p>
        {onResetFilters && (
          <LuxuryButton variant="outline" size="md" className="mt-6" onClick={onResetFilters}>
            Reset Filters
          </LuxuryButton>
        )}
      </div>
    );
  }

  return (
    <motion.div
      key={products.map((p) => p.id).join('-')}
      initial={shouldReduceMotion ? 'visible' : 'hidden'}
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06,
          },
        },
      }}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {products.map((product, idx) => (
        <ProductCard key={product.id} product={product} index={idx} />
      ))}
    </motion.div>
  );
}

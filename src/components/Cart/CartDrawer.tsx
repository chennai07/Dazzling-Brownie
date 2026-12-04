import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatINR } from '../../utils/format';
import { LuxuryButton } from '../Buttons/LuxuryButton';

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    totalItems,
    subtotal,
    deliveryFee,
    total,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        closeCart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  const freeDeliveryThreshold = 1999;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  const handleCheckoutPreview = () => {
    showToast({
      type: 'success',
      title: 'Order Request Prepared!',
      description: `Your ${totalItems}-item selection (${formatINR(total)}) is ready. This is a frontend showcase—no payment was charged.`,
    });
    clearCart();
    closeCart();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 bg-cocoa-950/55 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream-100 shadow-luxury-lg"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-cocoa-900/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-caramel-600" />
                <h2 className="font-serif text-xl font-semibold text-cocoa-900">
                  Your Patisserie Bag
                </h2>
                <span className="rounded-full bg-cocoa-900 px-2.5 py-0.5 text-xs font-medium text-cream-100">
                  {totalItems}
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cocoa-900/15 text-cocoa-800 transition hover:bg-cocoa-900 hover:text-cream-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Complimentary Delivery Bar */}
            {items.length > 0 && (
              <div className="border-b border-cocoa-900/10 bg-cream-200/60 px-6 py-3">
                <p className="flex items-center gap-1.5 text-xs font-medium text-cocoa-800">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-caramel-600" />
                  {remainingForFreeDelivery === 0 ? (
                    <span>You unlocked complimentary chilled delivery!</span>
                  ) : (
                    <span>
                      Add <strong>{formatINR(remainingForFreeDelivery)}</strong> more for
                      complimentary delivery.
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-cocoa-900/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full rounded-full bg-caramel-500"
                  />
                </div>
              </div>
            )}

            {/* Cart Items or Empty State */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-200 text-caramel-600">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-cocoa-900">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-cocoa-600">
                    Discover our signature Belgian couverture cakes, fudgy brownies, and artisanal
                    gift hampers.
                  </p>
                  <Link to="/menu" onClick={closeCart} className="mt-6">
                    <LuxuryButton variant="primary" size="md">
                      Browse Patisserie Menu
                    </LuxuryButton>
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const key = `${item.product.id}-${item.isEggless ? 'eggless' : 'classic'}`;
                      return (
                        <motion.li
                          key={key}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40 }}
                          transition={{ duration: 0.25 }}
                          className="flex gap-4 rounded-2xl border border-cocoa-900/10 bg-cream-50 p-3.5 shadow-sm"
                        >
                          <Link
                            to={`/product/${item.product.slug}`}
                            onClick={closeCart}
                            className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-cream-200"
                          >
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="h-full w-full object-cover"
                            />
                          </Link>

                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <Link
                                  to={`/product/${item.product.slug}`}
                                  onClick={closeCart}
                                  className="font-serif text-sm font-semibold leading-snug text-cocoa-900 hover:text-caramel-700"
                                >
                                  {item.product.name}
                                </Link>
                                <p className="mt-0.5 text-[11px] text-cocoa-600">
                                  {item.product.weight}
                                  {item.isEggless ? ' · Eggless' : ''}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.product.id, item.isEggless)}
                                aria-label={`Remove ${item.product.name}`}
                                className="rounded-full p-1 text-cocoa-500 transition hover:bg-rose-50 hover:text-rose-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-cocoa-900/15 bg-cream-100">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.product.id,
                                      item.quantity - 1,
                                      item.isEggless
                                    )
                                  }
                                  aria-label="Decrease quantity"
                                  className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa-800 transition hover:bg-cocoa-900/10"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-7 text-center text-xs font-semibold text-cocoa-900">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.product.id,
                                      item.quantity + 1,
                                      item.isEggless
                                    )
                                  }
                                  aria-label="Increase quantity"
                                  className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa-800 transition hover:bg-cocoa-900/10"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <span className="font-serif text-sm font-semibold text-cocoa-900">
                                {formatINR(item.product.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="border-t border-cocoa-900/10 bg-cream-50 px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-cocoa-700">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-cocoa-700">
                    <span>Insulated Delivery</span>
                    <span>{deliveryFee === 0 ? 'Complimentary' : formatINR(deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between border-t border-cocoa-900/10 pt-2.5 font-serif text-lg font-semibold text-cocoa-900">
                    <span>Total</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <LuxuryButton
                    variant="caramel"
                    size="lg"
                    fullWidth
                    onClick={handleCheckoutPreview}
                  >
                    Place Demo Order · {formatINR(total)}
                  </LuxuryButton>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-center text-xs font-medium text-cocoa-600 underline-offset-4 hover:text-cocoa-900 hover:underline"
                  >
                    Clear Bag
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

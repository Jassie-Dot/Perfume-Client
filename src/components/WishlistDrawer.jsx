import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRAND, CATALOG } from '../data/fragranceData';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds,
  onRemoveWishlist,
  onMoveToBag,
}) {
  const savedProducts = CATALOG.filter((item) => wishlistIds.includes(item.id));

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141210]/55 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Saved Fragrance Wishlist"
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="absolute top-0 right-0 h-full w-full max-w-md bg-[#FAF7F2] text-[#141210] border-l border-[#141210]/12 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 sm:px-8 h-[76px] border-b border-[#141210]/10 shrink-0">
              <div>
                <span className="font-ui text-[9px] uppercase tracking-[0.28em] text-[#9E7822] block">
                  {BRAND.name}
                </span>
                <h2 className="font-display text-2xl font-normal text-[#141210] flex items-center gap-2">
                  <span>Saved Wardrobe</span>
                  <Heart className="w-4 h-4 fill-[#9E7822] text-[#9E7822]" />
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="p-2 text-[#6E665C] hover:text-[#141210] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <Heart className="w-8 h-8 text-[#9E7822]/40 mb-4 stroke-[1.25]" />
                  <p className="font-display italic text-2xl text-[#141210]">
                    No creations saved yet.
                  </p>
                  <p className="font-ui text-xs text-[#6E665C] mt-2 max-w-xs">
                    Tap the heart icon on any Maison Nocturne extrait to curate your private scent wardrobe.
                  </p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {savedProducts.map((product) => {
                    const defaultVar = product.variants[product.variants.length > 1 ? 1 : 0];
                    return (
                      <li
                        key={product.id}
                        className="flex gap-4 pb-5 border-b border-[#141210]/10"
                      >
                        <div className="w-20 h-24 bg-[#F2ECE1] border border-[#141210]/10 shrink-0 overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-display text-xl text-[#141210]">
                                {product.name}
                              </h3>
                              <p className="font-ui text-[10px] uppercase tracking-[0.18em] text-[#6E665C]">
                                {defaultVar.size} • ${defaultVar.price}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveWishlist(product.id)}
                              aria-label={`Remove ${product.name}`}
                              className="text-[#6E665C] hover:text-[#141210] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              onMoveToBag(product, defaultVar);
                              onClose();
                            }}
                            className="mt-3 w-full bg-[#141210] hover:bg-[#9E7822] text-[#FAF7F2] font-ui text-[10px] uppercase tracking-[0.2em] py-2.5 px-3 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Move to Bag</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

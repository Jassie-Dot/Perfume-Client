import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Heart, Search, ShoppingBag, SlidersHorizontal, Star, X } from 'lucide-react';
import { CATALOG } from '../../data/fragranceData';

const CATEGORIES = ['All', 'Oud & Resin', 'Woody & Silk', 'Floral & Spice', 'Discovery Sets'];

export default function CollectionTab({
  onAddToCart,
  onQuickView,
  wishlistIds,
  onToggleWishlist,
  shouldFocusSearch,
  onSearchFocused,
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedSizes, setSelectedSizes] = useState(() => {
    const initial = {};
    CATALOG.forEach((item) => {
      initial[item.id] = item.variants.length > 1 ? 1 : 0;
    });
    return initial;
  });
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (shouldFocusSearch && searchInputRef.current) {
      searchInputRef.current.focus();
      onSearchFocused?.();
    }
  }, [shouldFocusSearch, onSearchFocused]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = CATALOG.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keyNotes.some((n) => n.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const handleCardAdd = (product) => {
    const varIdx = selectedSizes[product.id] ?? 0;
    const variant = product.variants[varIdx] || product.variants[0];
    onAddToCart(
      {
        id: `${product.id}-${variant.size}`,
        productId: product.id,
        name: product.name,
        subtitle: product.subtitle,
        size: variant.size,
        volumeDetail: variant.volumeDetail,
        price: variant.price,
        image: product.image,
      },
      1,
      true
    );
  };

  return (
    <div>
      {/* Storefront Controls Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-[#141210]/10">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 font-ui text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  active ? 'text-[#FAF7F2]' : 'text-[#6E665C] hover:text-[#141210] bg-white border border-[#141210]/10'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#141210]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex items-center bg-white border border-[#141210]/12 focus-within:border-[#9E7822] px-3.5 py-2.5 min-w-[240px]">
            <Search className="w-3.5 h-3.5 text-[#6E665C] mr-2.5 shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saffron, oud, iris..."
              aria-label="Search fragrances by note or name"
              className="w-full bg-transparent font-ui text-xs text-[#141210] placeholder:text-[#6E665C]/65 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="text-[#6E665C] hover:text-[#141210] ml-1.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative flex items-center bg-white border border-[#141210]/12 px-3.5 py-2.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#9E7822] mr-2 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort fragrances"
              className="bg-transparent font-ui text-[10px] uppercase tracking-[0.18em] text-[#141210] focus:outline-none cursor-pointer pr-2"
            >
              <option value="featured">Curated Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between py-5 text-[10px] font-ui uppercase tracking-[0.22em] text-[#6E665C]">
        <span>Showing {filteredProducts.length} of {CATALOG.length} Atelier Creations</span>
        <span>Complimentary 2ml Tester Included With Every Flacon</span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-white border border-[#141210]/8">
          <p className="font-display italic text-3xl text-[#141210]">
            No formulations match &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
            }}
            className="mt-5 border border-[#141210]/20 hover:border-[#9E7822] px-6 py-2.5 font-ui text-[10px] uppercase tracking-[0.22em] text-[#141210] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const selectedVarIdx = selectedSizes[product.id] ?? 0;
              const currentVariant = product.variants[selectedVarIdx] || product.variants[0];
              const wishlisted = wishlistIds.includes(product.id);

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group light-card light-card-hover flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Studio Image Area */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#F2ECE1]">
                      <img
                        src={product.image}
                        alt={`${product.name} ${product.subtitle}`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        loading="lazy"
                      />

                      {/* Top Badges & Wishlist */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
                        <span className="bg-[#FAF7F2]/92 backdrop-blur-sm border border-[#141210]/10 px-3 py-1 font-ui text-[9px] uppercase tracking-[0.22em] text-[#141210]">
                          {product.badge}
                        </span>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.85 }}
                          onClick={() => onToggleWishlist(product.id)}
                          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                          className="p-2.5 bg-[#FAF7F2]/90 backdrop-blur-sm border border-[#141210]/10 hover:border-[#9E7822] transition-colors cursor-pointer"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 transition-colors ${
                              wishlisted ? 'fill-[#9E7822] text-[#9E7822]' : 'text-[#141210]'
                            }`}
                          />
                        </motion.button>
                      </div>

                      {/* Quick View Overlay Pill on Hover */}
                      <div className="absolute inset-x-4 bottom-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <button
                          type="button"
                          onClick={() => onQuickView(product)}
                          className="w-full bg-[#FAF7F2]/95 hover:bg-[#141210] text-[#141210] hover:text-[#FAF7F2] border border-[#141210]/15 py-2.5 font-ui text-[10px] uppercase tracking-[0.22em] flex items-center justify-center gap-2 transition-colors cursor-pointer backdrop-blur-sm"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Quick View &amp; Engrave</span>
                        </button>
                      </div>
                    </div>

                    {/* Product Copy */}
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-ui uppercase tracking-[0.2em] text-[#9E7822]">
                        <span>{product.concentration}</span>
                        <span className="inline-flex items-center gap-1 text-[#141210]">
                          <Star className="w-3 h-3 fill-[#C59B38] text-[#C59B38]" />
                          {product.rating}
                          <span className="text-[#6E665C]">({product.reviewCount})</span>
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3 mt-2">
                        <h3 className="font-display text-2xl sm:text-[1.75rem] font-normal text-[#141210] leading-tight">
                          {product.name}
                        </h3>
                        <span className="font-display text-2xl text-[#141210] tabular-nums">
                          ${currentVariant.price}
                        </span>
                      </div>

                      <p className="font-ui text-xs text-[#6E665C] leading-relaxed mt-2 line-clamp-2">
                        {product.description}
                      </p>

                      {/* Key Note Chips */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {product.keyNotes.slice(0, 3).map((note) => (
                          <span
                            key={note}
                            className="bg-[#FAF7F2] border border-[#141210]/8 px-2.5 py-1 font-ui text-[9px] uppercase tracking-[0.15em] text-[#6E665C]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Size Switcher + Add to Bag Footer */}
                  <div className="px-6 pb-6 pt-2 space-y-3">
                    <div className="flex items-center gap-2">
                      {product.variants.map((variant, idx) => {
                        const isChosen = selectedVarIdx === idx;
                        return (
                          <button
                            key={variant.size}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [product.id]: idx }))
                            }
                            className={`flex-1 py-2 border font-ui text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                              isChosen
                                ? 'border-[#9E7822] bg-[#FAF7F2] text-[#141210] font-semibold'
                                : 'border-[#141210]/10 text-[#6E665C] hover:border-[#141210]/30'
                            }`}
                          >
                            {variant.size}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCardAdd(product)}
                      className="w-full bg-[#141210] hover:bg-[#9E7822] text-[#FAF7F2] font-ui text-[10px] font-semibold uppercase tracking-[0.24em] py-3.5 px-4 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag — ${currentVariant.price}</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

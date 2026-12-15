import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, ShieldCheck, Sparkles, Star, Truck, X } from 'lucide-react';
import { COLLECTOR_REVIEWS } from '../data/fragranceData';

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [innerTab, setInnerTab] = useState('notes');
  const [engraving, setEngraving] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantIdx(product.variants.length > 1 ? 1 : 0);
      setActiveImageIdx(0);
      setInnerTab('notes');
      setEngraving('');
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!product) return null;

  const variant = product.variants[selectedVariantIdx] || product.variants[0];
  const gallery = product.gallery?.length ? product.gallery : [product.image];

  const handleAdd = () => {
    onAddToCart(
      {
        id: `${product.id}-${variant.size}${engraving ? `-eng-${engraving}` : ''}`,
        productId: product.id,
        name: product.name,
        subtitle: product.subtitle,
        size: variant.size,
        volumeDetail: variant.volumeDetail,
        price: variant.price,
        image: product.image,
        engraving: engraving.trim().toUpperCase() || null,
      },
      1,
      true
    );
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 550);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141210]/65 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} quick view`}
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] text-[#141210] border border-[#141210]/12 shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 p-2 bg-white/85 hover:bg-white text-[#141210] border border-[#141210]/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Visual Gallery */}
            <div className="md:col-span-5 bg-[#F2ECE1] p-6 flex flex-col justify-between">
              <div className="relative aspect-[3/4] overflow-hidden bg-white border border-[#141210]/8">
                <img
                  src={gallery[activeImageIdx]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {engraving.trim() && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#FAF7F2]/92 backdrop-blur-sm border border-[#9E7822]/40 px-4 py-1.5 text-center shadow-sm">
                    <span className="block font-ui text-[8px] uppercase tracking-[0.26em] text-[#6E665C]">
                      Brass Plaque Preview
                    </span>
                    <span className="font-display text-lg tracking-[0.24em] text-[#141210]">
                      {engraving.toUpperCase()}
                    </span>
                  </div>
                )}
              </div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-3 gap-2.5 mt-3">
                  {gallery.map((imgSrc, idx) => (
                    <button
                      key={imgSrc + idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`aspect-square overflow-hidden border transition-all cursor-pointer ${
                        activeImageIdx === idx
                          ? 'border-[#9E7822] ring-1 ring-[#9E7822]/40'
                          : 'border-[#141210]/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={imgSrc} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Configuration & Tabbed Details */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pr-8">
                  <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#9E7822] font-medium">
                    {product.badge} • {product.concentration}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-[#141210]">
                    <Star className="w-3.5 h-3.5 fill-[#C59B38] text-[#C59B38]" />
                    <span className="font-medium tabular-nums">{product.rating}</span>
                    <span className="text-[#6E665C]">({product.reviewCount})</span>
                  </div>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#141210] mt-2">
                  {product.name}
                </h2>
                <p className="font-display italic text-lg text-[#6E665C]">
                  {product.subtitle}
                </p>

                {/* Inner Info Tabs */}
                <div className="flex gap-5 border-b border-[#141210]/10 mt-5">
                  {[
                    { id: 'notes', label: 'Olfactory Notes' },
                    { id: 'specs', label: 'Longevity & Specs' },
                    { id: 'reviews', label: 'Reviews' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setInnerTab(tab.id)}
                      className={`relative pb-2.5 font-ui text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                        innerTab === tab.id
                          ? 'text-[#141210] font-semibold'
                          : 'text-[#6E665C] hover:text-[#141210]'
                      }`}
                    >
                      {tab.label}
                      {innerTab === tab.id && (
                        <motion.span
                          layoutId="quickViewTabUnderline"
                          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#9E7822]"
                        />
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-4 min-h-[108px]">
                  {innerTab === 'notes' && (
                    <div>
                      <p className="font-ui text-xs sm:text-[13px] text-[#6E665C] leading-relaxed">
                        {product.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3.5">
                        {product.keyNotes.map((note) => (
                          <span
                            key={note}
                            className="bg-[#F2ECE1] border border-[#141210]/8 px-3 py-1 font-ui text-[10px] uppercase tracking-[0.16em] text-[#141210]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {innerTab === 'specs' && (
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      <div className="bg-white border border-[#141210]/8 p-3">
                        <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-[#6E665C] block">
                          Concentration
                        </span>
                        <span className="font-display text-xl text-[#141210] mt-0.5 block">
                          {product.concentration}
                        </span>
                      </div>
                      <div className="bg-white border border-[#141210]/8 p-3">
                        <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-[#6E665C] block">
                          Wear Time
                        </span>
                        <span className="font-display text-xl text-[#141210] mt-0.5 block">
                          {product.longevity}
                        </span>
                      </div>
                      <div className="bg-white border border-[#141210]/8 p-3">
                        <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-[#6E665C] block">
                          Sillage
                        </span>
                        <span className="font-display text-xl text-[#141210] mt-0.5 block">
                          {product.sillage}
                        </span>
                      </div>
                    </div>
                  )}

                  {innerTab === 'reviews' && (
                    <div className="space-y-3">
                      {COLLECTOR_REVIEWS.slice(0, 2).map((rev) => (
                        <div key={rev.id} className="bg-white border border-[#141210]/8 p-3">
                          <div className="flex items-center justify-between">
                            <span className="font-ui text-[11px] font-medium text-[#141210]">
                              {rev.author} • {rev.location}
                            </span>
                            <span className="font-ui text-[9px] uppercase tracking-[0.18em] text-[#9E7822]">
                              {rev.batch}
                            </span>
                          </div>
                          <p className="font-ui text-xs text-[#6E665C] mt-1 line-clamp-2">
                            &ldquo;{rev.body}&rdquo;
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Size Selector */}
                <div className="mt-5">
                  <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C] block mb-2.5">
                    Select Flacon Volume
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {product.variants.map((v, idx) => (
                      <button
                        key={v.size}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`p-3 text-left border transition-all cursor-pointer ${
                          selectedVariantIdx === idx
                            ? 'border-[#9E7822] bg-white shadow-sm'
                            : 'border-[#141210]/12 bg-white/50 hover:border-[#141210]/30'
                        }`}
                      >
                        <span className="block font-ui text-[10px] uppercase tracking-[0.18em] text-[#141210]">
                          {v.size}
                        </span>
                        <span className="block font-display text-xl text-[#9E7822] mt-0.5">
                          ${v.price}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Complimentary Engraving */}
                {product.id !== 'discovery-coffret' && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="qv-engraving"
                        className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C] flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3 h-3 text-[#9E7822]" />
                        Complimentary Monogram Engraving (Optional)
                      </label>
                      <span className="font-ui text-[9px] uppercase tracking-[0.18em] text-[#9E7822]">
                        Free
                      </span>
                    </div>
                    <input
                      id="qv-engraving"
                      type="text"
                      maxLength={3}
                      value={engraving}
                      onChange={(e) => setEngraving(e.target.value.replace(/[^a-zA-Z.]/g, ''))}
                      placeholder="Up to 3 initials (e.g. M.N)"
                      className="w-full bg-white border border-[#141210]/15 focus:border-[#9E7822] px-3.5 py-2.5 font-ui text-xs uppercase tracking-[0.24em] text-[#141210] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#6E665C]/60 focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-6 pt-5 border-t border-[#141210]/10 space-y-3">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex-1 bg-[#141210] hover:bg-[#9E7822] text-[#FAF7F2] font-ui text-[11px] font-semibold uppercase tracking-[0.22em] py-3.5 px-6 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <span>Add to Bag — ${variant.price}</span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className={`px-4 border transition-colors cursor-pointer flex items-center justify-center ${
                      isWishlisted
                        ? 'border-[#9E7822] bg-[#9E7822]/10 text-[#9E7822]'
                        : 'border-[#141210]/15 bg-white text-[#141210] hover:border-[#9E7822]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#9E7822]' : ''}`} />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-ui uppercase tracking-[0.16em] text-[#6E665C]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#9E7822]" /> Complimentary Express
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9E7822]" /> 2ml Sample-First Guarantee
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

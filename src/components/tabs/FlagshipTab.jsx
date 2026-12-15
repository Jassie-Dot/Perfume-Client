import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Check, Gift, Minus, Plus, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react';
import { BRAND, CATALOG, COLLECTOR_REVIEWS } from '../../data/fragranceData';

export default function FlagshipTab({ onAddToCart }) {
  const flagship = CATALOG[0];
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(1); // 100ml default
  const [engraving, setEngraving] = useState('');
  const [giftCoffret, setGiftCoffret] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const variant = flagship.variants[selectedVariantIdx] || flagship.variants[1];

  const handleAdd = () => {
    onAddToCart(
      {
        id: `${flagship.id}-${variant.size}${engraving ? `-eng-${engraving.toUpperCase()}` : ''}`,
        productId: flagship.id,
        name: flagship.name,
        subtitle: flagship.subtitle,
        size: variant.size,
        volumeDetail: variant.volumeDetail,
        price: variant.price,
        image: flagship.image,
        engraving: engraving.trim().toUpperCase() || null,
        giftCoffret,
      },
      quantity,
      true
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div className="space-y-16">
      {/* 2-Column Bespoke Studio Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Studio Multi-Angle Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[16/11] overflow-hidden bg-[#0E0D10] border border-[#141210]/10 shadow-lg">
            <motion.img
              key={flagship.gallery[activeGalleryIdx]}
              initial={{ opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              src={flagship.gallery[activeGalleryIdx]}
              alt={`${flagship.name} angle ${activeGalleryIdx + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Live Engraved Plaque Preview Overlay */}
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
              <div className="bg-[#FAF7F2]/94 backdrop-blur-md border border-[#9E7822]/35 px-5 py-3 shadow-md">
                <span className="block font-ui text-[9px] uppercase tracking-[0.24em] text-[#6E665C]">
                  {engraving.trim() ? 'Bespoke Brass Plaque Engraving' : 'Edition Stamp'}
                </span>
                <span className="font-display text-2xl tracking-[0.22em] text-[#141210]">
                  {engraving.trim() ? engraving.toUpperCase() : 'NO. 014 / GRASSE'}
                </span>
              </div>

              <span className="bg-[#141210]/85 text-[#FAF7F2] px-3.5 py-2 font-ui text-[10px] uppercase tracking-[0.22em]">
                {BRAND.concentration}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { src: flagship.gallery[0], label: 'Sillage Mist' },
              { src: flagship.gallery[1], label: 'Brass Atomizer' },
              { src: flagship.gallery[2], label: 'Golden Silk Arc' },
            ].map((thumb, idx) => (
              <button
                key={thumb.label}
                type="button"
                onClick={() => setActiveGalleryIdx(idx)}
                className={`group relative aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                  activeGalleryIdx === idx
                    ? 'border-[#9E7822] ring-2 ring-[#9E7822]/30'
                    : 'border-[#141210]/12 opacity-75 hover:opacity-100'
                }`}
              >
                <img src={thumb.src} alt={thumb.label} className="w-full h-full object-cover" />
                <span className="absolute bottom-2 left-2.5 bg-[#FAF7F2]/90 px-2 py-0.5 font-ui text-[9px] uppercase tracking-[0.18em] text-[#141210]">
                  {thumb.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Interactive Bespoke Configurator */}
        <div className="lg:col-span-5 light-card p-7 sm:p-9">
          <div className="flex items-center justify-between">
            <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#9E7822] font-medium">
              FLAGSHIP BESPOKE STUDIO
            </span>
            <span className="inline-flex items-center gap-1 font-ui text-xs text-[#141210]">
              <Star className="w-3.5 h-3.5 fill-[#C59B38] text-[#C59B38]" />
              {flagship.rating} ({flagship.reviewCount} reviews)
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-normal text-[#141210] mt-2">
            {flagship.name}
          </h2>
          <p className="font-display italic text-xl text-[#6E665C] mt-0.5">
            {flagship.subtitle} • 14+ Hour Wear
          </p>

          <p className="font-ui text-xs sm:text-sm text-[#6E665C] leading-relaxed mt-4">
            {flagship.description}
          </p>

          {/* Size Selector */}
          <div className="mt-7">
            <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C] block mb-2.5">
              1. Choose Flacon Volume
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {flagship.variants.map((v, idx) => (
                <button
                  key={v.size}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`p-3.5 text-left border transition-all cursor-pointer ${
                    selectedVariantIdx === idx
                      ? 'border-[#9E7822] bg-[#FAF7F2] shadow-sm'
                      : 'border-[#141210]/12 bg-white hover:border-[#141210]/30'
                  }`}
                >
                  <span className="block font-ui text-[10px] uppercase tracking-[0.18em] text-[#141210]">
                    {v.size}
                  </span>
                  <span className="block font-display text-2xl text-[#9E7822] mt-0.5">
                    ${v.price}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Monogram Engraving */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="flagship-engraving"
                className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C] flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#9E7822]" />
                2. Complimentary Monogram Engraving
              </label>
              <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-[#9E7822]">
                Atelier Service
              </span>
            </div>
            <input
              id="flagship-engraving"
              type="text"
              maxLength={3}
              value={engraving}
              onChange={(e) => setEngraving(e.target.value.replace(/[^a-zA-Z.]/g, ''))}
              placeholder="Enter up to 3 initials (optional)"
              className="w-full bg-[#FAF7F2] border border-[#141210]/15 focus:border-[#9E7822] px-4 py-3 font-ui text-xs uppercase tracking-[0.26em] text-[#141210] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#6E665C]/65 focus:outline-none"
            />
          </div>

          {/* Presentation Coffret Toggle */}
          <button
            type="button"
            onClick={() => setGiftCoffret((v) => !v)}
            className={`mt-5 w-full flex items-center justify-between p-3.5 border text-left transition-colors cursor-pointer ${
              giftCoffret
                ? 'border-[#9E7822]/50 bg-[#FAF7F2]'
                : 'border-[#141210]/10 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Gift className="w-4 h-4 text-[#9E7822]" />
              <div>
                <p className="font-ui text-[11px] uppercase tracking-[0.16em] text-[#141210]">
                  Linen Presentation Coffret &amp; Wax Seal
                </p>
                <p className="font-ui text-[11px] text-[#6E665C]">
                  Includes 2ml sample vial to test before unsealing
                </p>
              </div>
            </div>
            <span
              className={`w-5 h-5 flex items-center justify-center border ${
                giftCoffret
                  ? 'bg-[#9E7822] border-[#9E7822] text-white'
                  : 'border-[#141210]/25'
              }`}
            >
              {giftCoffret && <Check className="w-3 h-3" />}
            </span>
          </button>

          {/* Quantity + Reserve CTA */}
          <div className="mt-6 pt-6 border-t border-[#141210]/10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#6E665C] block">
                  Total Allocation
                </span>
                <span className="font-display text-3xl text-[#141210] tabular-nums">
                  ${variant.price * quantity}
                </span>
              </div>

              <div className="flex items-center border border-[#141210]/15 bg-[#FAF7F2]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 text-[#6E665C] hover:text-[#141210] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center font-ui text-xs text-[#141210] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="p-3 text-[#6E665C] hover:text-[#141210] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="w-full bg-[#141210] hover:bg-[#9E7822] text-[#FAF7F2] font-ui text-[11px] font-semibold uppercase tracking-[0.24em] py-4 px-6 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added Custom Flacon to Bag</span>
                </>
              ) : (
                <span>Reserve Bespoke Flacon — ${variant.price * quantity}</span>
              )}
            </button>

            <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-[#141210]/8 text-center">
              <div className="flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-[#9E7822]" />
                <span className="font-ui text-[9px] uppercase tracking-[0.14em] text-[#6E665C]">
                  2-Day Courier
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#9E7822]" />
                <span className="font-ui text-[9px] uppercase tracking-[0.14em] text-[#6E665C]">
                  30-Day Sample Try
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Award className="w-4 h-4 text-[#9E7822]" />
                <span className="font-ui text-[9px] uppercase tracking-[0.14em] text-[#6E665C]">
                  Batch Certified
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Collector Reviews */}
      <div className="pt-10 border-t border-[#141210]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#9E7822] block mb-2">
              VERIFIED COLLECTOR IMPRESSIONS
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#141210]">
              4.9 / 5.0 Across 142 Private Allocations
            </h3>
          </div>
          <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#6E665C]">
            98% Recommend Liquid Obsidian
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COLLECTOR_REVIEWS.map((rev) => (
            <article key={rev.id} className="light-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C59B38] text-[#C59B38]" />
                    ))}
                  </div>
                  <span className="font-ui text-[9px] uppercase tracking-[0.18em] text-[#9E7822]">
                    {rev.batch}
                  </span>
                </div>
                <h4 className="font-display text-xl text-[#141210]">{rev.title}</h4>
                <p className="font-ui text-xs text-[#6E665C] leading-relaxed mt-2.5">
                  &ldquo;{rev.body}&rdquo;
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#141210]/8 flex items-center justify-between text-[10px] font-ui uppercase tracking-[0.16em] text-[#6E665C]">
                <span className="text-[#141210] font-medium">{rev.author}</span>
                <span>{rev.location}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

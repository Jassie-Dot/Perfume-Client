import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Droplets, Eye, ShoppingBag, Sparkles, Wind } from 'lucide-react';
import { ACCORD_INTENSITIES, CATALOG, OLFACTORY_TIERS } from '../../data/fragranceData';

const MOODS = [
  { id: 'nocturnal', label: 'Nocturnal & Resinous', desc: 'Smoked amber, saffron & velvet shadow' },
  { id: 'serene', label: 'Warm & Tactile', desc: 'Creamy sandalwood, cashmere & white tea' },
  { id: 'architectural', label: 'Powdery & Crisp', desc: 'Florentine iris, rose & white suede' },
  { id: 'commanding', label: 'Opulent & Rare', desc: '15-year aged Assam oud & incense' },
];

export default function OlfactoryLabTab({ onAddToCart, onQuickView }) {
  const [selectedMood, setSelectedMood] = useState('nocturnal');
  const [selectedIntensity, setSelectedIntensity] = useState('enveloping');

  const recommendation = (() => {
    if (selectedMood === 'serene') return CATALOG[2]; // Santal Velours
    if (selectedMood === 'architectural') return CATALOG[3]; // Iris Nocturne
    if (selectedMood === 'commanding') return CATALOG[4]; // Oud Impérial
    if (selectedIntensity === 'intimate') return CATALOG[1]; // Ambre Fumé
    return CATALOG[0]; // Liquid Obsidian
  })();

  const recVariant = recommendation.variants[recommendation.variants.length > 1 ? 1 : 0];

  return (
    <div className="space-y-14">
      {/* Interactive Scent Concierge Finder */}
      <div className="bg-[#F2ECE1] border border-[#141210]/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#9E7822] flex items-center gap-2 mb-2">
              <Compass className="w-3.5 h-3.5" />
              BESPOKE OLFACTORY CONCIERGE
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#141210]">
              Compose Your Signature Allocation
            </h3>
          </div>

          <div>
            <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C] block mb-3">
              1. Select Atmospheric Character
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MOODS.map((mood) => {
                const active = selectedMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => setSelectedMood(mood.id)}
                    className={`p-4 text-left border transition-all cursor-pointer ${
                      active
                        ? 'border-[#9E7822] bg-white shadow-sm'
                        : 'border-[#141210]/10 bg-white/60 hover:bg-white'
                    }`}
                  >
                    <span className="block font-display text-xl text-[#141210]">
                      {mood.label}
                    </span>
                    <span className="block font-ui text-[11px] text-[#6E665C] mt-0.5">
                      {mood.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C] block mb-3">
              2. Preferred Projection
            </span>
            <div className="flex flex-wrap gap-3">
              {[
                { id: 'enveloping', label: 'Enveloping Trail (14+ Hrs)', icon: Wind },
                { id: 'intimate', label: 'Intimate Skin Veil (10+ Hrs)', icon: Droplets },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = selectedIntensity === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedIntensity(opt.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 border font-ui text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#141210] bg-[#141210] text-[#FAF7F2]'
                        : 'border-[#141210]/15 bg-white text-[#141210] hover:border-[#9E7822]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-[#C59B38]" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Matched Result Card */}
        <motion.div
          key={recommendation.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5 light-card p-5 sm:p-6 flex flex-col sm:flex-row lg:flex-col gap-5"
        >
          <div className="relative aspect-[4/3] sm:w-44 lg:w-full overflow-hidden bg-[#F2ECE1] shrink-0">
            <img
              src={recommendation.image}
              alt={recommendation.name}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-3 left-3 bg-[#FAF7F2]/95 px-2.5 py-1 font-ui text-[9px] uppercase tracking-[0.22em] text-[#9E7822]">
              Atelier Match
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div>
              <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#9E7822]">
                {recommendation.concentration} • {recommendation.longevity}
              </span>
              <div className="flex items-baseline justify-between gap-2 mt-1">
                <h4 className="font-display text-3xl text-[#141210]">{recommendation.name}</h4>
                <span className="font-display text-2xl text-[#141210]">${recVariant.price}</span>
              </div>
              <p className="font-ui text-xs text-[#6E665C] mt-2 leading-relaxed">
                {recommendation.description}
              </p>
            </div>

            <div className="flex gap-2.5 mt-5">
              <button
                type="button"
                onClick={() =>
                  onAddToCart(
                    {
                      id: `${recommendation.id}-${recVariant.size}`,
                      productId: recommendation.id,
                      name: recommendation.name,
                      subtitle: recommendation.subtitle,
                      size: recVariant.size,
                      volumeDetail: recVariant.volumeDetail,
                      price: recVariant.price,
                      image: recommendation.image,
                    },
                    1,
                    true
                  )
                }
                className="flex-1 bg-[#141210] hover:bg-[#9E7822] text-[#FAF7F2] font-ui text-[10px] font-semibold uppercase tracking-[0.22em] py-3 px-4 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add {recVariant.size}</span>
              </button>
              <button
                type="button"
                onClick={() => onQuickView(recommendation)}
                aria-label={`Inspect ${recommendation.name}`}
                className="border border-[#141210]/15 hover:border-[#9E7822] px-3.5 py-3 text-[#141210] transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 3-Tier Architectural Olfactory Pyramid (Liquid Obsidian Study) */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#9E7822] flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              OLFACTORY ARCHITECTURE • LIQUID OBSIDIAN
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#141210]">
              Three-Act Molecular Evolution
            </h3>
          </div>
          <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C]">
            32% EXTRAIT DE PARFUM
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {OLFACTORY_TIERS.map((tier) => (
            <article
              key={tier.tier}
              className="light-card light-card-hover p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#9E7822] font-medium">
                    {tier.tier}
                  </span>
                  <span className="font-ui text-[10px] uppercase tracking-[0.18em] text-[#6E665C]">
                    {tier.timing}
                  </span>
                </div>
                <h4 className="font-display text-3xl font-normal text-[#141210]">
                  {tier.title}
                </h4>
                <p className="font-ui text-xs text-[#6E665C] leading-relaxed mt-3">
                  {tier.description}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#141210]/8 space-y-4">
                {tier.notes.map((note) => (
                  <div key={note.name} className="flex items-baseline justify-between gap-3">
                    <div>
                      <p className="font-display text-lg text-[#141210] leading-snug">
                        {note.name}
                      </p>
                      <p className="font-ui text-[11px] text-[#6E665C]">{note.descriptor}</p>
                    </div>
                    <span className="font-ui text-[9px] uppercase tracking-[0.16em] text-[#9E7822] shrink-0">
                      {note.origin}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accord Intensity Spectrum */}
      <div className="light-card p-7 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          <div>
            <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#9E7822] block mb-1">
              ACCORD SPECTRUM
            </span>
            <h4 className="font-display text-2xl sm:text-3xl font-normal text-[#141210]">
              Dry-Down Intensity Profile
            </h4>
          </div>
          <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C]">
            14+ HOUR WEAR TESTED
          </span>
        </div>

        <div className="space-y-5">
          {ACCORD_INTENSITIES.map((accord) => (
            <div key={accord.label} className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-ui text-[11px] uppercase tracking-[0.2em] text-[#141210] font-medium w-20">
                    {accord.label}
                  </span>
                  <span className="hidden sm:inline font-ui text-xs text-[#6E665C]">
                    {accord.highlight}
                  </span>
                </div>
                <span className="font-ui text-[11px] text-[#9E7822] font-medium tabular-nums">
                  {accord.value}%
                </span>
              </div>
              <div className="relative h-[3px] w-full bg-[#141210]/8 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: accord.value / 100 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 origin-left bg-gradient-to-r from-[#C47B2B] via-[#C59B38] to-[#9E7822]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

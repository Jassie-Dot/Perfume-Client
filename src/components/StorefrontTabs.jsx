import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, FlaskConical, MapPin, ShoppingBag, Sparkles } from 'lucide-react';
import { STORE_TABS } from '../data/fragranceData';
import CollectionTab from './tabs/CollectionTab';
import FlagshipTab from './tabs/FlagshipTab';
import OlfactoryLabTab from './tabs/OlfactoryLabTab';
import AtelierTab from './tabs/AtelierTab';
import BoutiquesTab from './tabs/BoutiquesTab';

const TAB_ICONS = {
  collection: ShoppingBag,
  flagship: Sparkles,
  olfactory: FlaskConical,
  atelier: Compass,
  boutiques: MapPin,
};

export default function StorefrontTabs({
  activeTab,
  onTabChange,
  onAddToCart,
  onQuickView,
  wishlistIds,
  onToggleWishlist,
  shouldFocusSearch,
  onSearchFocused,
}) {
  return (
    <section id="storefront" className="relative bg-[#FAF7F2] text-[#141210]">
      {/* Silk-Smooth Dark-to-Light Luxury Transition Bridge */}
      <div
        aria-hidden="true"
        className="w-full h-36 sm:h-48 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, #070709 0%, #191614 28%, #5E554B 58%, #D9D0C1 82%, #FAF7F2 100%)',
        }}
      />

      {/* Editorial Storefront Header */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-8 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#9E7822] block mb-3">
              MAISON NOCTURNE • E-BOUTIQUE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#141210] leading-[1.03]">
              From Nocturnal Mist to<br />
              <span className="italic text-[#6E665C]">Sunlit Limestone Atelier</span>
            </h2>
          </div>

          <p className="font-ui text-xs sm:text-sm text-[#6E665C] max-w-md leading-relaxed">
            Explore our complete 28–35% Extrait de Parfum wardrobe, configure bespoke engraved flacons, or consult our Grasse olfactory finder.
          </p>
        </div>

        {/* Signature Framer Motion Tab Bar */}
        <div
          role="tablist"
          aria-label="Maison Nocturne E-Commerce Sections"
          className="mt-10 flex items-stretch gap-2 overflow-x-auto pb-2 border-b border-[#141210]/12 no-scrollbar"
        >
          {STORE_TABS.map((tab) => {
            const Icon = TAB_ICONS[tab.id] || Sparkles;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`relative shrink-0 px-5 py-3.5 text-left transition-colors cursor-pointer group ${
                  isActive ? 'text-[#141210]' : 'text-[#6E665C] hover:text-[#141210]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeStoreTabBg"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 bg-white border border-[#141210]/10 shadow-sm"
                  />
                )}
                {isActive && (
                  <motion.div
                    layoutId="activeStoreTabBar"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#9E7822] z-20"
                  />
                )}

                <div className="relative z-10 flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-[#9E7822]' : 'text-[#6E665C] group-hover:text-[#9E7822]'
                    }`}
                  />
                  <div>
                    <span className="block font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-semibold whitespace-nowrap">
                      {tab.label}
                    </span>
                    <span className="block font-ui text-[9px] uppercase tracking-[0.14em] text-[#6E665C] whitespace-nowrap">
                      {tab.subtitle}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Tab Viewport */}
        <div className="pt-10 pb-20 sm:pb-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === 'collection' && (
                <CollectionTab
                  onAddToCart={onAddToCart}
                  onQuickView={onQuickView}
                  wishlistIds={wishlistIds}
                  onToggleWishlist={onToggleWishlist}
                  shouldFocusSearch={shouldFocusSearch}
                  onSearchFocused={onSearchFocused}
                />
              )}

              {activeTab === 'flagship' && (
                <FlagshipTab onAddToCart={onAddToCart} />
              )}

              {activeTab === 'olfactory' && (
                <OlfactoryLabTab
                  onAddToCart={onAddToCart}
                  onQuickView={onQuickView}
                />
              )}

              {activeTab === 'atelier' && (
                <AtelierTab onSelectCollection={() => onTabChange('collection')} />
              )}

              {activeTab === 'boutiques' && <BoutiquesTab />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

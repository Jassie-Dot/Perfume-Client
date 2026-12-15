import React, { useEffect, useState } from 'react';
import { Heart, Search, ShoppingBag } from 'lucide-react';
import { BRAND } from '../data/fragranceData';

export default function Navbar({
  cartCount,
  wishlistCount,
  activeTab,
  onSelectTab,
  onOpenCart,
  onOpenWishlist,
  onScrollToHero,
}) {
  const [scrolledPastAct1, setScrolledPastAct1] = useState(false);
  const [inLightZone, setInLightZone] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledPastAct1(y > window.innerHeight * 0.72);

      const storefrontEl = document.getElementById('storefront');
      if (storefrontEl) {
        const rect = storefrontEl.getBoundingClientRect();
        // Switch navbar to light luxury ivory once the light storefront enters under the header
        setInLightZone(rect.top <= 120);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navTabs = [
    { id: 'collection', label: 'Collection' },
    { id: 'flagship', label: 'Flagship' },
    { id: 'olfactory', label: 'Olfactory Lab' },
    { id: 'atelier', label: 'Atelier' },
    { id: 'boutiques', label: 'Salons' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-[76px]">
      {/* Subtle top-edge vignette behind sticky navbar during dark hero to mask levitated cap rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 right-0 h-[14vh] z-[-1] transition-opacity duration-500 ${
          inLightZone ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background: 'linear-gradient(to bottom, #070709 0%, transparent 100%)',
        }}
      />

      <nav
        aria-label="Primary Navigation"
        className={`h-full w-full transition-all duration-500 ${
          inLightZone
            ? 'bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#141210]/10 text-[#141210]'
            : scrolledPastAct1
            ? 'bg-[#070709]/76 backdrop-blur-md border-b border-[#D4AF37]/20 text-[#F5F2EB]'
            : 'bg-transparent border-b border-transparent text-[#F5F2EB]'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Left Navigation Tabs */}
          <div className="flex items-center gap-4 lg:gap-7">
            <button
              type="button"
              onClick={onScrollToHero}
              className={`font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                inLightZone
                  ? 'text-[#6E665C] hover:text-[#9E7822]'
                  : 'text-[#F5F2EB]/80 hover:text-[#D4AF37]'
              }`}
            >
              Film
            </button>
            {navTabs.slice(0, 3).map((tab) => {
              const isSelected = inLightZone && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`hidden md:inline-block font-ui text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#9E7822] font-semibold'
                      : inLightZone
                      ? 'text-[#141210]/75 hover:text-[#9E7822]'
                      : 'text-[#F5F2EB]/80 hover:text-[#D4AF37]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Center Brand Wordmark */}
          <button
            type="button"
            onClick={onScrollToHero}
            className={`font-display text-lg sm:text-xl md:text-2xl font-normal tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
              inLightZone
                ? 'text-[#141210] hover:text-[#9E7822]'
                : 'text-[#F5F2EB] hover:text-[#E8C96A]'
            }`}
          >
            {BRAND.name}
          </button>

          {/* Right Tabs & E-Commerce Utility Actions */}
          <div className="flex items-center gap-4 lg:gap-7">
            {navTabs.slice(3).map((tab) => {
              const isSelected = inLightZone && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`hidden lg:inline-block font-ui text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#9E7822] font-semibold'
                      : inLightZone
                      ? 'text-[#141210]/75 hover:text-[#9E7822]'
                      : 'text-[#F5F2EB]/80 hover:text-[#D4AF37]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            {/* Quick Search Jump to Collection */}
            <button
              type="button"
              onClick={() => onSelectTab('collection', { focusSearch: true })}
              aria-label="Search fragrances"
              className={`hidden sm:inline-flex items-center transition-colors cursor-pointer ${
                inLightZone
                  ? 'text-[#141210]/75 hover:text-[#9E7822]'
                  : 'text-[#F5F2EB]/80 hover:text-[#D4AF37]'
              }`}
            >
              <Search className="w-4 h-4 stroke-[1.6]" />
            </button>

            {/* Wishlist Trigger */}
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Open wishlist (${wishlistCount} saved)`}
              className={`relative inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                inLightZone
                  ? 'text-[#141210]/80 hover:text-[#9E7822]'
                  : 'text-[#F5F2EB]/85 hover:text-[#E8C96A]'
              }`}
            >
              <Heart className="w-4 h-4 stroke-[1.6]" />
              {wishlistCount > 0 && (
                <span className="font-ui text-[10px] font-medium tabular-nums text-[#9E7822]">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Trigger */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className={`group flex items-center gap-2 font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                inLightZone
                  ? 'text-[#141210] hover:text-[#9E7822]'
                  : 'text-[#F5F2EB] hover:text-[#E8C96A]'
              }`}
            >
              <ShoppingBag
                className={`w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                  inLightZone ? 'text-[#9E7822]' : 'text-[#D4AF37]'
                }`}
              />
              <span className="hidden sm:inline">Bag</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full border px-1.5 text-[10px] font-medium tabular-nums ${
                  inLightZone
                    ? 'border-[#9E7822]/40 bg-[#9E7822]/12 text-[#141210]'
                    : 'border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#E8C96A]'
                }`}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

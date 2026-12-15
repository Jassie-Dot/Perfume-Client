import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { BRAND } from '../data/fragranceData';

export default function Navbar({ cartCount, onOpenCart, onNavigate }) {
  const [scrolledPastAct1, setScrolledPastAct1] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.72;
      setScrolledPastAct1(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-[76px]">
      {/* Subtle top-edge vignette behind sticky navbar to seamlessly mask levitated cap rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 h-[14vh] z-[-1]"
        style={{
          background: 'linear-gradient(to bottom, #070709 0%, transparent 100%)',
        }}
      />

      <nav
        aria-label="Primary Navigation"
        className={`h-full w-full transition-all duration-500 ${
          scrolledPastAct1
            ? 'bg-[#070709]/72 backdrop-blur-md border-b border-[#D4AF37]/20'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left Navigation */}
          <div className="flex items-center gap-5 sm:gap-8">
            <button
              type="button"
              onClick={() => onNavigate('#story')}
              className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Story
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#notes')}
              className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Notes
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#collection')}
              className="hidden sm:inline-block font-ui text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Collection
            </button>
          </div>

          {/* Center Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('#story')}
            className="font-display text-lg sm:text-xl md:text-2xl font-normal tracking-[0.18em] text-[#F5F2EB] hover:text-[#E8C96A] transition-colors cursor-pointer whitespace-nowrap"
          >
            {BRAND.name}
          </button>

          {/* Right Actions */}
          <div className="flex items-center gap-5 sm:gap-8">
            <button
              type="button"
              onClick={() => onNavigate('#craft')}
              className="hidden sm:inline-block font-ui text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Craft
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="group flex items-center gap-2.5 font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB] hover:text-[#E8C96A] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37] transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span>Bag</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-1.5 text-[10px] font-medium text-[#E8C96A] tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

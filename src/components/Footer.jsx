import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND, STORE_TABS } from '../data/fragranceData';

export default function Footer({ onSelectTab, onScrollToHero }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-[#F2ECE1] text-[#141210] pt-20 pb-10 px-5 sm:px-8 lg:px-12 border-t border-[#141210]/10">
      <div className="mx-auto max-w-[1360px] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* Column 1: E-Boutique Tabs */}
          <div className="md:col-span-3">
            <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#9E7822] block mb-5 font-medium">
              THE E-BOUTIQUE
            </span>
            <ul className="space-y-3 font-ui text-xs tracking-[0.16em] uppercase text-[#6E665C]">
              <li>
                <button
                  type="button"
                  onClick={onScrollToHero}
                  className="hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Interactive Film
                </button>
              </li>
              {STORE_TABS.map((tab) => (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    className="hover:text-[#141210] transition-colors cursor-pointer"
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Salons & Concierge */}
          <div className="md:col-span-4">
            <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#9E7822] block mb-5 font-medium">
              ATELIERS &amp; CONCIERGE
            </span>
            <div className="space-y-4 font-ui text-xs text-[#6E665C] leading-relaxed">
              <div>
                <p className="text-[#141210] tracking-[0.14em] uppercase text-[11px] font-medium">
                  Paris Flagship Salon
                </p>
                <p>14 Rue Saint-Honoré, 75001 Paris</p>
              </div>
              <div>
                <p className="text-[#141210] tracking-[0.14em] uppercase text-[11px] font-medium">
                  Grasse Extraction House
                </p>
                <p>8 Chemin des Parfumeurs, 06130 Grasse</p>
              </div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#9E7822]">
                concierge@maisonnocturne.fr
              </p>
            </div>
          </div>

          {/* Column 3: Private Allocation List */}
          <div className="md:col-span-5">
            <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#9E7822] block mb-4 font-medium">
              PRIVATE ALLOCATION LIST
            </span>
            <p className="font-display italic text-2xl sm:text-3xl text-[#141210] font-light">
              Receive early invitations to numbered cellar releases &amp; ATELIER10 privileges.
            </p>

            <form onSubmit={handleSubmit} className="mt-6">
              <div className="relative flex items-center border-b border-[#141210]/25 focus-within:border-[#9E7822] transition-colors pb-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for Private Allocation List"
                  className="w-full bg-transparent font-ui text-xs sm:text-sm text-[#141210] placeholder:text-[#6E665C]/70 focus:outline-none pr-10"
                />
                <button
                  type="submit"
                  aria-label="Join Private Allocation List"
                  className="text-[#9E7822] hover:text-[#141210] transition-colors p-1 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="mt-3 inline-flex items-center gap-2 font-ui text-[10px] uppercase tracking-[0.22em] text-[#9E7822]"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Registered for Batch No. 015 Allocation</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-[#141210]/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C]">
          <span>© 2026 {BRAND.name}. ALL RIGHTS RESERVED.</span>
          <span>{BRAND.origin} • EXTRAIT DE PARFUM</span>
        </div>
      </div>

      {/* Full-Width Oversized Watermark Typography at 5% Opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none mt-8 -mb-5 sm:-mb-9 w-full overflow-hidden text-center"
      >
        <p className="font-display font-light tracking-[0.14em] text-[10.5vw] leading-none text-[#141210]/[0.05] whitespace-nowrap">
          {BRAND.name}
        </p>
      </div>
    </footer>
  );
}

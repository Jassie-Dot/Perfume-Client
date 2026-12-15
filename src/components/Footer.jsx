import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND } from '../data/fragranceData';

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-[#070709] pt-24 pb-12 px-5 sm:px-8 lg:px-12 border-t border-[#D4AF37]/15">
      <div className="mx-auto max-w-[1360px] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-20">
          {/* Column 1: Maison Navigation */}
          <div className="md:col-span-3">
            <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#D4AF37] block mb-5">
              THE MAISON
            </span>
            <ul className="space-y-3 font-ui text-xs tracking-[0.16em] uppercase text-[#9A948A]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('#story')}
                  className="hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  Scroll Experience
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('#notes')}
                  className="hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  Olfactory Pyramid
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('#collection')}
                  className="hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  Editions &amp; Reserve
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('#craft')}
                  className="hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  Grasse Savoir-Faire
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Boutiques & Client Care */}
          <div className="md:col-span-4">
            <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#D4AF37] block mb-5">
              ATELIERS &amp; CONCIERGE
            </span>
            <div className="space-y-4 font-ui text-xs text-[#9A948A] font-light leading-relaxed">
              <div>
                <p className="text-[#F5F2EB] tracking-[0.12em] uppercase text-[11px]">
                  Paris Flagship Salon
                </p>
                <p>14 Rue Saint-Honoré, 75001 Paris</p>
              </div>
              <div>
                <p className="text-[#F5F2EB] tracking-[0.12em] uppercase text-[11px]">
                  Grasse Extraction House
                </p>
                <p>Chemin des Parfumeurs, 06130 Grasse</p>
              </div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#D4AF37]/80">
                concierge@maisonnocturne.fr
              </p>
            </div>
          </div>

          {/* Column 3: Private Allocation List */}
          <div className="md:col-span-5">
            <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#D4AF37] block mb-4">
              PRIVATE ALLOCATION LIST
            </span>
            <p className="font-display italic text-2xl text-[#F5F2EB] font-light">
              Receive early invitations to numbered cellar releases.
            </p>

            <form onSubmit={handleSubmit} className="mt-6">
              <div className="relative flex items-center border-b border-[#D4AF37]/35 focus-within:border-[#D4AF37] transition-colors pb-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for Private Allocation List"
                  className="w-full bg-transparent font-ui text-xs sm:text-sm text-[#F5F2EB] placeholder:text-[#9A948A]/60 focus:outline-none pr-10"
                />
                <button
                  type="submit"
                  aria-label="Join Private Allocation List"
                  className="text-[#D4AF37] hover:text-[#E8C96A] transition-colors p-1 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="mt-3 inline-flex items-center gap-2 font-ui text-[10px] uppercase tracking-[0.22em] text-[#E8C96A]"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Registered for Private Batch No. 015 Allocation</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-[#D4AF37]/12 flex flex-col sm:flex-row items-center justify-between gap-4 font-ui text-[10px] uppercase tracking-[0.22em] text-[#9A948A]/75">
          <span>© 2026 {BRAND.name}. ALL RIGHTS RESERVED.</span>
          <span>{BRAND.origin} • EXTRAIT DE PARFUM</span>
        </div>
      </div>

      {/* Full-Width Oversized Watermark Typography at 5% Opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none mt-10 -mb-6 sm:-mb-10 w-full overflow-hidden text-center"
      >
        <p className="font-display font-light tracking-[0.14em] text-[10.5vw] leading-none text-[#F5F2EB]/[0.05] whitespace-nowrap">
          {BRAND.name}
        </p>
      </div>
    </footer>
  );
}

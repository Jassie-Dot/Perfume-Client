import React from 'react';
import { Award, Droplets, Hourglass, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';

export default function AtelierTab({ onSelectCollection }) {
  return (
    <div className="space-y-12">
      {/* Editorial Grasse Hero Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center light-card overflow-hidden">
        <div className="lg:col-span-7 aspect-[16/10] bg-[#F2ECE1] overflow-hidden">
          <img
            src="/images/grasse-atelier.jpg"
            alt="Maison Nocturne Grasse maceration vessels and formulation table"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="lg:col-span-5 p-7 sm:p-10 space-y-5">
          <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#9E7822] block">
            GRASSE EXTRACTION HOUSE • EST. PARIS
          </span>
          <h3 className="font-display text-3xl sm:text-4xl font-light text-[#141210] leading-[1.08]">
            Engineered in Silence.<br />
            <span className="italic text-[#6E665C]">Aged in Limestone.</span>
          </h3>
          <p className="font-ui text-xs sm:text-sm text-[#6E665C] leading-relaxed">
            Every Maison Nocturne batch is compounded in Alpes-Maritimes using organic French beetroot alcohol and unbleached botanical absolutes—free from synthetic dyes, UV stabilizers, or parabens.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#141210]/10">
            <div>
              <span className="font-display text-2xl sm:text-3xl text-[#9E7822]">84</span>
              <span className="block font-ui text-[9px] uppercase tracking-[0.18em] text-[#6E665C] mt-0.5">
                Days Cellar Rest
              </span>
            </div>
            <div>
              <span className="font-display text-2xl sm:text-3xl text-[#9E7822]">32%</span>
              <span className="block font-ui text-[9px] uppercase tracking-[0.18em] text-[#6E665C] mt-0.5">
                Extrait Oil
              </span>
            </div>
            <div>
              <span className="font-display text-2xl sm:text-3xl text-[#9E7822]">420g</span>
              <span className="block font-ui text-[9px] uppercase tracking-[0.18em] text-[#6E665C] mt-0.5">
                Crystal Glass
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric 3-Card Light Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <article className="lg:col-span-7 light-card light-card-hover p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#9E7822]">
              01 / MATURATION
            </span>
            <Hourglass className="w-4 h-4 text-[#9E7822]" />
          </div>
          <div className="mt-8">
            <h4 className="font-display text-3xl text-[#141210]">
              12-Week Dark Cellar Maceration
            </h4>
            <p className="font-ui text-xs sm:text-sm text-[#6E665C] leading-relaxed mt-3">
              Raw resins, iris butter, and saffron distillations rest undisturbed at 11°C in sealed stainless vats before 0°C chill filtration—allowing sharp top volatiles to fuse seamlessly into the amber core.
            </p>
          </div>
          <div className="mt-6 pt-5 border-t border-[#141210]/8 flex items-center justify-between text-[10px] font-ui uppercase tracking-[0.2em] text-[#6E665C]">
            <span>Batch Numbered By Hand</span>
            <span className="text-[#9E7822]">No. 014 Active</span>
          </div>
        </article>

        <article className="lg:col-span-5 light-card light-card-hover p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#9E7822]">
              02 / FLACON ARCHITECTURE
            </span>
            <Sparkles className="w-4 h-4 text-[#9E7822]" />
          </div>
          <div className="mt-8">
            <h4 className="font-display text-3xl text-[#141210]">
              Hand-Polished Smoked Crystal
            </h4>
            <p className="font-ui text-xs sm:text-sm text-[#6E665C] leading-relaxed mt-3">
              Diamond-faceted heavyweight flint glass paired with a magnetic obsidian cap and weighted brass micro-diffusion atomizer engineered for an ultra-fine mist cloud.
            </p>
          </div>
          <div className="mt-6 pt-5 border-t border-[#141210]/8 flex items-center justify-between text-[10px] font-ui uppercase tracking-[0.2em] text-[#6E665C]">
            <span>Normandy Glassworks</span>
            <span className="text-[#9E7822]">Refillable Neck</span>
          </div>
        </article>

        {/* Refill Program & Ethical Provenance */}
        <article className="lg:col-span-12 bg-[#F2ECE1] border border-[#141210]/10 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#9E7822] flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5" />
              SUSTAINABLE LUXURY • REFILL FOUNTAIN
            </span>
            <h4 className="font-display text-3xl sm:text-4xl text-[#141210]">
              Traceable Botanicals &amp; Lifetime Flacon Refills
            </h4>
            <p className="font-ui text-xs sm:text-sm text-[#6E665C] leading-relaxed max-w-2xl">
              Every 50ml, 100ml, and 200ml flacon features a precision screw-neck collar. Bring your numbered vessel to any Maison Nocturne Salon—or order a sealed 100ml Atelier Refill Pouch—for a 25% collector privilege.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { icon: ShieldCheck, title: 'CITES Certified', sub: 'Sustainable Assam Agarwood' },
              { icon: Droplets, title: 'Zero Colorants', sub: 'Pure natural amber hue' },
              { icon: Award, title: 'IFRA Verified', sub: 'Batch purity certificate' },
              { icon: RefreshCw, title: '25% Refill Credit', sub: 'Across all Paris/Milan salons' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white border border-[#141210]/8 p-4">
                  <Icon className="w-4 h-4 text-[#9E7822] mb-2" />
                  <p className="font-ui text-[11px] uppercase tracking-[0.14em] text-[#141210] font-medium">
                    {item.title}
                  </p>
                  <p className="font-ui text-[11px] text-[#6E665C] mt-0.5">{item.sub}</p>
                </div>
              );
            })}
          </div>
        </article>
      </div>

      <div className="text-center pt-2">
        <button
          type="button"
          onClick={onSelectCollection}
          className="inline-flex items-center gap-2 border border-[#141210] hover:bg-[#141210] text-[#141210] hover:text-[#FAF7F2] font-ui text-[10px] uppercase tracking-[0.24em] px-8 py-4 transition-colors cursor-pointer"
        >
          Explore All 06 Creations
        </button>
      </div>
    </div>
  );
}

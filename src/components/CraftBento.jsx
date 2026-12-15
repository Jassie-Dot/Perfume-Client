import React from 'react';
import { Sparkles, Hourglass, ShieldCheck } from 'lucide-react';

export default function CraftBento() {
  return (
    <section
      id="craft"
      className="relative bg-[#070709] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#D4AF37]/12"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] block mb-3">
              ATELIER SAVOIR-FAIRE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-[#F5F2EB] leading-[1.05]">
              Engineered in Silence.<br />
              <span className="italic text-[#9A948A]">Poured by Hand.</span>
            </h2>
          </div>
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-[#9A948A]">
            BATCH NO. 014 • NUMBERED EDITION
          </p>
        </div>

        {/* Asymmetric 3-Card Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1 (Wide): 12-Week Dark Cellar Maceration */}
          <article className="lg:col-span-7 glass-surface p-8 sm:p-10 transition-all duration-500 hover:border-[#D4AF37]/45 flex flex-col justify-between min-h-[300px]">
            <div className="flex items-center justify-between">
              <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                01 / MATURATION
              </span>
              <Hourglass className="w-4 h-4 text-[#D4AF37]/75" />
            </div>

            <div className="mt-10">
              <h3 className="font-display text-3xl sm:text-4xl font-light text-[#F5F2EB] leading-tight">
                12-Week Dark Cellar Maceration
              </h3>
              <p className="font-ui text-xs sm:text-sm text-[#9A948A] leading-relaxed mt-4 max-w-xl font-light">
                Before filtration, raw botanical absolutes rest undisturbed in temperature-controlled limestone vaults at 11°C. Eighty-four days of stillness fuse sharp saffron and dark oud into a single velvety amber chord.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D4AF37]/12 flex flex-wrap gap-8">
              <div>
                <span className="font-display text-2xl text-[#E8C96A]">84 Days</span>
                <span className="block font-ui text-[10px] uppercase tracking-[0.22em] text-[#9A948A] mt-0.5">
                  Vault Rest
                </span>
              </div>
              <div>
                <span className="font-display text-2xl text-[#E8C96A]">32%</span>
                <span className="block font-ui text-[10px] uppercase tracking-[0.22em] text-[#9A948A] mt-0.5">
                  Pure Extrait Oil
                </span>
              </div>
              <div>
                <span className="font-display text-2xl text-[#E8C96A]">0°C</span>
                <span className="block font-ui text-[10px] uppercase tracking-[0.22em] text-[#9A948A] mt-0.5">
                  Chill Filtration
                </span>
              </div>
            </div>
          </article>

          {/* Card 2: Hand-Polished Heavy Smoked Crystal Flacon */}
          <article className="lg:col-span-5 glass-surface p-8 sm:p-10 transition-all duration-500 hover:border-[#D4AF37]/45 flex flex-col justify-between min-h-[300px]">
            <div className="flex items-center justify-between">
              <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                02 / ARCHITECTURE
              </span>
              <Sparkles className="w-4 h-4 text-[#D4AF37]/75" />
            </div>

            <div className="mt-10">
              <h3 className="font-display text-3xl sm:text-4xl font-light text-[#F5F2EB] leading-tight">
                Hand-Polished Heavy Smoked Crystal Flacon
              </h3>
              <p className="font-ui text-xs sm:text-sm text-[#9A948A] leading-relaxed mt-4 font-light">
                Each bevelled monolith is diamond-cut from thick architectural flint glass, paired with a magnetic obsidian-inlaid cap and a weighted brushed-brass micro-diffusion nozzle.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D4AF37]/12 flex items-center justify-between">
              <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#F5F2EB]/80">
                420g Solid Glass Weight
              </span>
              <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                Refillable Seal
              </span>
            </div>
          </article>

          {/* Card 3: Ethically Harvested Rare Resins & Botanicals */}
          <article className="lg:col-span-12 glass-surface p-8 sm:p-10 transition-all duration-500 hover:border-[#D4AF37]/45">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                    03 / PROVENANCE &amp; PURITY
                  </span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-light text-[#F5F2EB] leading-tight">
                  Ethically Harvested Rare Resins &amp; Botanicals
                </h3>
                <p className="font-ui text-xs sm:text-sm text-[#9A948A] leading-relaxed mt-4 max-w-2xl font-light">
                  We partner directly with single-origin cooperatives across Andalusia, Reggio Calabria, and Assam—securing traceable wild-harvested labdanum, hand-stripped red saffron, and CITES-certified agarwood distilled without synthetic phthalates or UV dyes.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-[#D4AF37]/15 pt-6 lg:pt-0 lg:pl-8">
                <div>
                  <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                    IFRA COMPLIANT
                  </span>
                  <p className="font-ui text-xs text-[#9A948A] mt-1 font-light">
                    100% transparent batch certificates
                  </p>
                </div>
                <div>
                  <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                    CRUELTY FREE
                  </span>
                  <p className="font-ui text-xs text-[#9A948A] mt-1 font-light">
                    Organic beetroot alcohol base
                  </p>
                </div>
                <div>
                  <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                    ZERO DYES
                  </span>
                  <p className="font-ui text-xs text-[#9A948A] mt-1 font-light">
                    Natural resin amber hue
                  </p>
                </div>
                <div>
                  <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                    GRASSE CRAFTED
                  </span>
                  <p className="font-ui text-xs text-[#9A948A] mt-1 font-light">
                    Compounded in Alpes-Maritimes
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

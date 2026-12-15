import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACCORD_INTENSITIES, OLFACTORY_TIERS } from '../data/fragranceData';

gsap.registerPlugin(ScrollTrigger);

export default function ScentPyramid() {
  const sectionRef = useRef(null);
  const barsRef = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      barsRef.current.forEach((barEl, index) => {
        if (!barEl) return;
        const target = ACCORD_INTENSITIES[index]?.value ?? 80;
        gsap.fromTo(
          barEl,
          { scaleX: 0 },
          {
            scaleX: target / 100,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: barEl,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="notes"
      ref={sectionRef}
      className="relative bg-[#070709] py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-12 border-t border-[#D4AF37]/12"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-[#D4AF37]/15">
          <div>
            <span className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] block mb-4">
              OLFACTORY ARCHITECTURE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F2EB] leading-[1.04]">
              A Three-Act Composition<br />
              <span className="italic text-[#9A948A]">of Shadow &amp; Resin</span>
            </h2>
          </div>
          <p className="font-ui text-xs sm:text-sm text-[#9A948A] max-w-md leading-relaxed font-light">
            Formulated at 32% Extrait de Parfum concentration, Liquid Obsidian unfolds across fourteen hours—from electric saffron ignition to molten ambergris warmth.
          </p>
        </div>

        {/* 3-Tier Architectural Pyramid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mt-14">
          {OLFACTORY_TIERS.map((tier) => (
            <article
              key={tier.tier}
              className="group glass-surface p-7 sm:p-9 transition-colors duration-500 hover:border-[#D4AF37]/45 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                    {tier.tier}
                  </span>
                  <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#9A948A]">
                    {tier.timing}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-light text-[#F5F2EB] group-hover:text-[#E8C96A] transition-colors duration-300">
                  {tier.title}
                </h3>

                <p className="font-ui text-xs sm:text-[13px] leading-relaxed text-[#9A948A] mt-3.5 font-light">
                  {tier.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D4AF37]/12 space-y-4">
                {tier.notes.map((note) => (
                  <div
                    key={note.name}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <p className="font-display text-lg text-[#F5F2EB] leading-snug">
                        {note.name}
                      </p>
                      <p className="font-ui text-[11px] text-[#9A948A] font-light">
                        {note.descriptor}
                      </p>
                    </div>
                    <span className="font-ui text-[9px] uppercase tracking-[0.18em] text-[#D4AF37]/75 shrink-0">
                      {note.origin}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Accord Intensity Bars */}
        <div className="mt-16 glass-surface p-7 sm:p-10 lg:p-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-9">
            <div>
              <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#D4AF37] block mb-1.5">
                ACCORD SPECTRUM
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-light text-[#F5F2EB]">
                Dry-Down Intensity Profile
              </h3>
            </div>
            <span className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#9A948A]">
              EXTRAIT • 32% AROMATIC OILS
            </span>
          </div>

          <div className="space-y-6">
            {ACCORD_INTENSITIES.map((accord, idx) => (
              <div key={accord.label} className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-ui text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB] w-20">
                      {accord.label}
                    </span>
                    <span className="hidden sm:inline font-ui text-[11px] text-[#9A948A] font-light">
                      {accord.highlight}
                    </span>
                  </div>
                  <span className="font-ui text-[11px] text-[#D4AF37] tabular-nums tracking-[0.15em]">
                    {accord.value}%
                  </span>
                </div>
                <div className="relative h-[2px] w-full bg-[#F5F2EB]/10 overflow-hidden">
                  <div
                    ref={(el) => {
                      barsRef.current[idx] = el;
                    }}
                    className="absolute inset-0 origin-left bg-gradient-to-r from-[#C47B2B] via-[#D4AF37] to-[#E8C96A] will-change-transform"
                    style={{ transform: `scaleX(${accord.value / 100})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

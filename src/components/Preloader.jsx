import React, { useEffect, useState } from 'react';
import { BRAND } from '../data/fragranceData';

export default function Preloader({ progress, isReady }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!isReady) return;
    const timer = window.setTimeout(() => {
      setHidden(true);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [isReady]);

  if (hidden) return null;

  const pct = Math.min(100, Math.max(4, Math.round(progress * 100)));

  return (
    <div
      aria-hidden={isReady}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070709] px-6 transition-opacity duration-700 ease-out ${
        isReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center max-w-sm w-full">
        <span className="font-ui text-[10px] uppercase tracking-[0.34em] text-[#9A948A] mb-4">
          {BRAND.origin}
        </span>

        <h1 className="font-display text-3xl sm:text-4xl font-light tracking-[0.18em] text-[#F5F2EB]">
          {BRAND.name}
        </h1>

        {/* 1px expanding gold progress line (GPU transform scaleX) */}
        <div className="relative w-56 sm:w-64 h-[1px] bg-[#F5F2EB]/10 mt-8 overflow-hidden">
          <div
            className="absolute inset-0 bg-[#D4AF37] origin-left transition-transform duration-200 ease-out"
            style={{ transform: `scaleX(${Math.max(0.04, progress)})` }}
          />
        </div>

        <div className="mt-4 flex items-center justify-between w-56 sm:w-64 font-ui text-[10px] tracking-[0.26em] text-[#9A948A]">
          <span>MACERATING SEQUENCE</span>
          <span className="text-[#D4AF37] tabular-nums">{pct}%</span>
        </div>
      </div>
    </div>
  );
}

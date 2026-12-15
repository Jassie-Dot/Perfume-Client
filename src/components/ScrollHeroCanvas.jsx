import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { BRAND, PRODUCTS } from '../data/fragranceData';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 150;
const INITIAL_UNLOCK_FRAMES = 35;

const CHAPTERS = [
  { id: 1, num: '01', label: 'Reveal', targetProgress: 0.02 },
  { id: 2, num: '02', label: 'Opening', targetProgress: 0.27 },
  { id: 3, num: '03', label: 'Heart', targetProgress: 0.46 },
  { id: 4, num: '04', label: 'Atomizer', targetProgress: 0.635 },
  { id: 5, num: '05', label: 'Sillage', targetProgress: 0.94 },
];

function getFramePath(indexZeroBased) {
  const num = String(indexZeroBased + 1).padStart(4, '0');
  return `/frames/frame_${num}.webp`;
}

export default function ScrollHeroCanvas({
  onPreloadProgress,
  onInitialReady,
  onReserveBottle,
  onExploreNotes,
  scrollToProgress,
}) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const framesRef = useRef(new Array(TOTAL_FRAMES));
  const currentFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  const act1Ref = useRef(null);
  const act2Ref = useRef(null);
  const act2LineRef = useRef(null);
  const act3Ref = useRef(null);
  const act4Ref = useRef(null);
  const act4LineRef = useRef(null);
  const phase5ARef = useRef(null);
  const phase5BRef = useRef(null);

  const [activeChapter, setActiveChapter] = useState(1);
  const [cardInteractive, setCardInteractive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const flagship = PRODUCTS[0];

  // Draw a specific frame with HiDPI scaling & object-fit: cover math
  const drawFrame = useCallback((frameIdx, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frameIdx)));
    if (!force && clamped === lastDrawnFrameRef.current) return;

    // Pick requested frame or fallback to nearest already-loaded frame
    let img = framesRef.current[clamped];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const lower = clamped - offset;
        const upper = clamped + offset;
        if (lower >= 0 && framesRef.current[lower]?.complete && framesRef.current[lower]?.naturalWidth > 0) {
          img = framesRef.current[lower];
          break;
        }
        if (upper < TOTAL_FRAMES && framesRef.current[upper]?.complete && framesRef.current[upper]?.naturalWidth > 0) {
          img = framesRef.current[upper];
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const targetW = Math.round(vw * dpr);
    const targetH = Math.round(vh * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#070709';
    ctx.fillRect(0, 0, vw, vh);

    const imgAspect = img.naturalWidth / img.naturalHeight;
    const viewAspect = vw / vh;

    let drawW;
    let drawH;
    let dx;
    let dy;

    if (viewAspect > imgAspect) {
      drawW = vw;
      drawH = vw / imgAspect;
      dx = 0;
      dy = (vh - drawH) * 0.5;
    } else {
      drawH = vh;
      drawW = vh * imgAspect;
      dy = 0;
      // Bias focal X slightly left on narrow screens once bottle glides to left third
      const blend = Math.max(0, Math.min(1, (clamped - 18) / 10));
      const focalX = 0.5 - 0.16 * blend;
      const rawDx = vw * 0.5 - drawW * focalX;
      dx = Math.max(vw - drawW, Math.min(0, rawDx));
    }

    ctx.drawImage(img, dx, dy, drawW, drawH);
    lastDrawnFrameRef.current = clamped;
  }, []);

  // Detect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handleChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Two-stage frame preloading: 0001-0035 first, then 0036-0150 silently
  useEffect(() => {
    let cancelled = false;

    if (reducedMotion) {
      const staticImg = new Image();
      staticImg.src = getFramePath(144); // frame_0145.webp
      staticImg.onload = () => {
        if (cancelled) return;
        framesRef.current[144] = staticImg;
        currentFrameRef.current = 144;
        drawFrame(144, true);
        onPreloadProgress(1);
        onInitialReady();
      };
      staticImg.onerror = () => {
        if (!cancelled) {
          onPreloadProgress(1);
          onInitialReady();
        }
      };
      return () => {
        cancelled = true;
      };
    }

    let initialLoaded = 0;

    const loadSingleFrame = (idx) =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = getFramePath(idx);
        img.onload = () => {
          framesRef.current[idx] = img;
          if (idx === 0) {
            drawFrame(0, true);
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    const runPreload = async () => {
      // Phase 1: Preload frames 0001 - 0035 to unlock quickly
      const initialPromises = [];
      for (let i = 0; i < INITIAL_UNLOCK_FRAMES; i++) {
        initialPromises.push(
          loadSingleFrame(i).then(() => {
            if (cancelled) return;
            initialLoaded += 1;
            onPreloadProgress(initialLoaded / INITIAL_UNLOCK_FRAMES);
          })
        );
      }

      await Promise.all(initialPromises);
      if (cancelled) return;
      onPreloadProgress(1);
      onInitialReady();

      // Phase 2: Silently preload frames 0036 - 0150 in small batches
      const batchSize = 6;
      for (let start = INITIAL_UNLOCK_FRAMES; start < TOTAL_FRAMES; start += batchSize) {
        if (cancelled) return;
        const batch = [];
        for (let i = start; i < Math.min(TOTAL_FRAMES, start + batchSize); i++) {
          batch.push(loadSingleFrame(i));
        }
        await Promise.all(batch);
        // If user already scrolled into this newly loaded frame, refresh draw
        if (!cancelled && Math.round(currentFrameRef.current) >= start) {
          drawFrame(currentFrameRef.current, true);
        }
      }
    };

    runPreload();

    return () => {
      cancelled = true;
    };
  }, [reducedMotion, drawFrame, onPreloadProgress, onInitialReady]);

  // Handle resize cleanly
  useEffect(() => {
    const handleResize = () => {
      drawFrame(currentFrameRef.current, true);
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame]);

  // GSAP ScrollTrigger Choreography
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const frameProxy = { frame: 0 };

      // Set initial hidden states for Acts 2–5
      gsap.set([act2Ref.current, act3Ref.current, act4Ref.current, phase5ARef.current, phase5BRef.current], {
        opacity: 0,
        y: 22,
      });
      gsap.set(act1Ref.current, { opacity: 1, y: 0 });
      if (act2LineRef.current) gsap.set(act2LineRef.current, { scaleX: 0, transformOrigin: 'right center' });
      if (act4LineRef.current) gsap.set(act4LineRef.current, { scaleX: 0, transformOrigin: 'right center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          onUpdate: (self) => {
            const p = self.progress;
            let chap = 1;
            if (p >= 0.72) chap = 5;
            else if (p >= 0.55) chap = 4;
            else if (p >= 0.37) chap = 3;
            else if (p >= 0.16) chap = 2;

            setActiveChapter((prev) => (prev !== chap ? chap : prev));
            setCardInteractive((prev) => {
              const next = p >= 0.855;
              return prev !== next ? next : prev;
            });
          },
        },
      });

      // 1:1 Frame Scrub across 100 timeline units
      tl.to(
        frameProxy,
        {
          frame: TOTAL_FRAMES - 1,
          ease: 'none',
          duration: 100,
          onUpdate: () => {
            currentFrameRef.current = frameProxy.frame;
            drawFrame(frameProxy.frame);
          },
        },
        0
      );

      // ACT 1: 0% - 14%
      tl.to(act1Ref.current, { opacity: 0, y: -32, duration: 5, ease: 'power2.in' }, 9);

      // ACT 2: 18% - 36%
      tl.to(act2Ref.current, { opacity: 1, y: 0, duration: 3.5, ease: 'power2.out' }, 18);
      if (act2LineRef.current) {
        tl.to(act2LineRef.current, { scaleX: 1, duration: 4.5, ease: 'power2.out' }, 19);
      }
      tl.to(act2Ref.current, { opacity: 0, y: -20, duration: 3.5, ease: 'power2.in' }, 32.5);

      // ACT 3: 38% - 54%
      tl.to(act3Ref.current, { opacity: 1, y: 0, duration: 3.5, ease: 'power2.out' }, 38);
      tl.to(act3Ref.current, { opacity: 0, y: -20, duration: 3.5, ease: 'power2.in' }, 50.5);

      // ACT 4: 56% - 71% (Must fade out completely by 71% to clear the mist spray path)
      tl.to(act4Ref.current, { opacity: 1, y: 0, duration: 3, ease: 'power2.out' }, 56);
      if (act4LineRef.current) {
        tl.to(act4LineRef.current, { scaleX: 1, duration: 4, ease: 'power2.out' }, 57);
      }
      tl.to(act4Ref.current, { opacity: 0, y: -16, duration: 3.5, ease: 'power2.in' }, 67.5);

      // PHASE 5A: 73% - 84% (Lower-Right only; upper-right 100% unobstructed)
      tl.to(phase5ARef.current, { opacity: 1, y: 0, duration: 3, ease: 'power2.out' }, 73);
      tl.to(phase5ARef.current, { opacity: 0, y: -14, duration: 3, ease: 'power2.in' }, 81);

      // PHASE 5B: 85% - 100% (Lower-Right Persistent Conversion Card)
      tl.to(phase5BRef.current, { opacity: 1, y: 0, duration: 4, ease: 'power2.out' }, 85);
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, drawFrame]);

  const handleRailClick = (targetProgress) => {
    if (!sectionRef.current || !scrollToProgress) return;
    scrollToProgress(sectionRef.current, targetProgress);
  };

  // Reduced-motion static luxury hero
  if (reducedMotion) {
    return (
      <section
        id="story"
        className="relative w-full h-[100svh] overflow-hidden bg-[#070709]"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, #070709 0%, rgba(7,7,9,0.75) 5%, transparent 15%), linear-gradient(to top, #070709 0%, transparent 14%)',
          }}
        />
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-10 flex flex-col justify-end md:justify-end pb-10 md:pb-14 items-end">
          <div className="glass-surface-strong p-6 sm:p-8 max-w-md w-full">
            <p className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#D4AF37] mb-2">
              {BRAND.name} • HAUTE PARFUMERIE
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-light text-[#F5F2EB] tracking-[0.04em]">
              {BRAND.scent}
            </h1>
            <p className="font-ui text-[11px] uppercase tracking-[0.22em] text-[#9A948A] mt-2">
              {flagship.volumeDetail}
            </p>
            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-3xl text-[#F5F2EB]">${flagship.price}</span>
              <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                32% Extrait
              </span>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onReserveBottle(flagship)}
                className="flex-1 bg-[#D4AF37] hover:bg-[#E8C96A] text-[#070709] font-ui text-[11px] font-semibold uppercase tracking-[0.22em] py-3.5 px-6 transition-colors cursor-pointer"
              >
                Reserve Bottle
              </button>
              <button
                type="button"
                onClick={onExploreNotes}
                className="border border-[#D4AF37]/35 hover:border-[#D4AF37] text-[#F5F2EB] font-ui text-[11px] uppercase tracking-[0.22em] py-3.5 px-5 transition-colors cursor-pointer"
              >
                Explore Scent Pyramid
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative w-full h-[550vh] bg-[#070709]"
    >
      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 w-full h-[100svh] overflow-hidden bg-[#070709]">
        {/* Scrubbed WebP Frame Canvas */}
        <canvas
          ref={canvasRef}
          aria-label="Liquid Obsidian 3D rotating bottle and golden mist animation"
          className="block w-full h-full"
        />

        {/* Top Edge Vignette (masks levitated cap lip along top 4% during frames 95-150) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[16%] z-10"
          style={{
            background:
              'linear-gradient(to bottom, #070709 0%, rgba(7,7,9,0.75) 34%, transparent 100%)',
          }}
        />

        {/* Bottom Edge Vignette (seamless blend into #notes section below) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[15%] z-10"
          style={{
            background: 'linear-gradient(to top, #070709 0%, transparent 100%)',
          }}
        />

        {/* Mobile Bottom Safe-Area Dark Scrim (<768px) */}
        <div
          aria-hidden="true"
          className="pointer-events-none md:hidden absolute inset-x-0 bottom-0 h-[44%] z-10"
          style={{
            background:
              'linear-gradient(to top, rgba(7,7,9,0.94) 0%, rgba(7,7,9,0.72) 60%, transparent 100%)',
          }}
        />

        {/* ACT 1 — Opening Reveal (0% - 14%) | Upper-Center on Desktop, Bottom Safe Area on Mobile */}
        <div
          ref={act1Ref}
          className="pointer-events-none absolute z-20 inset-x-0 bottom-8 px-6 md:bottom-auto md:top-[16%] md:px-0 flex flex-col items-center text-center will-change-transform"
        >
          <span className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#D4AF37] mb-3">
            HAUTE PARFUMERIE • EXTRAIT
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-light tracking-[0.06em] leading-[0.95] text-[#F5F2EB]">
            {BRAND.scent}
          </h1>
          <p className="font-display italic text-lg sm:text-2xl text-[#9A948A] mt-3 tracking-wide">
            {BRAND.subtitle}
          </p>
        </div>

        {/* Act 1 Scroll Cue at Bottom-Center */}
        <div
          aria-hidden="true"
          className={`pointer-events-none hidden md:flex flex-col items-center gap-2.5 absolute bottom-7 left-1/2 -translate-x-1/2 z-20 transition-opacity duration-500 ${
            activeChapter === 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="font-ui text-[9px] uppercase tracking-[0.3em] text-[#9A948A]">
            Scroll to Unveil
          </span>
          <div className="relative w-[1px] h-10 bg-[#D4AF37]/20 overflow-hidden">
            <div className="w-full h-1/2 bg-[#D4AF37] animate-scroll-line" />
          </div>
        </div>

        {/* ACT 2 — Top Notes & Silhouette (18% - 36%) | Middle-Right */}
        <div
          ref={act2Ref}
          className="pointer-events-none absolute z-20 bottom-8 left-5 right-5 md:bottom-auto md:right-auto md:left-[55%] md:top-1/2 md:-translate-y-1/2 md:max-w-md will-change-transform"
        >
          {/* Delicate 1px gold horizontal hairline extending left toward the glass */}
          <div
            ref={act2LineRef}
            aria-hidden="true"
            className="hidden md:block absolute right-full top-3.5 mr-6 w-28 lg:w-40 h-[1px] bg-gradient-to-l from-[#D4AF37]/75 to-transparent"
          />
          <div className="flex items-center gap-3 mb-3">
            <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
              01 / THE OPENING
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-[#F5F2EB] leading-[1.06]">
            Black Silk &amp; Spiced Amber
          </h2>
          <p className="font-ui text-xs sm:text-sm leading-relaxed text-[#9A948A] mt-3.5 font-light">
            Crisp Calabrian Bergamot fractures through obsidian silk, releasing glowing threads of Khorasan Red Saffron and cracked Tellicherry Black Pepper.
          </p>
        </div>

        {/* ACT 3 — Heart Notes & Concentration (38% - 54%) | Middle-Right */}
        <div
          ref={act3Ref}
          className="pointer-events-none absolute z-20 bottom-8 left-5 right-5 md:bottom-auto md:right-auto md:left-[55%] md:top-1/2 md:-translate-y-1/2 md:max-w-md will-change-transform"
        >
          <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#D4AF37] block mb-3">
            02 / THE HEART
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-[#F5F2EB] leading-[1.06]">
            Macerated for Twelve Weeks
          </h2>
          <p className="font-ui text-xs sm:text-sm leading-relaxed text-[#9A948A] mt-3.5 font-light">
            Smoked Spanish Labdanum folds into nocturnal Damask Rose and radiant Golden Amber Resin, resting in cold stone vaults until each molecule harmonizes.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <span className="glass-surface px-3.5 py-2 font-ui text-[10px] uppercase tracking-[0.2em] text-[#E8C96A]">
              {BRAND.concentration}
            </span>
            <span className="glass-surface px-3.5 py-2 font-ui text-[10px] uppercase tracking-[0.2em] text-[#F5F2EB]/85">
              {BRAND.batch}
            </span>
          </div>
        </div>

        {/* ACT 4 — Cap Lift & Atomizer (56% - 71%) | Upper-Middle-Right + SVG Gold Leader Line at y: 28% */}
        <div
          ref={act4Ref}
          className="pointer-events-none absolute z-20 bottom-8 left-5 right-5 md:bottom-auto md:right-auto md:left-[55%] md:top-[25%] md:max-w-md will-change-transform"
        >
          {/* Animated SVG thin gold leader line + glowing dot pointing left toward exposed nozzle */}
          <div
            ref={act4LineRef}
            aria-hidden="true"
            className="hidden md:flex items-center absolute right-full top-3 mr-5 w-[15vw] max-w-[230px]"
          >
            <svg
              viewBox="0 0 220 16"
              fill="none"
              className="w-full h-4 overflow-visible"
              preserveAspectRatio="none"
            >
              <line
                x1="10"
                y1="8"
                x2="220"
                y2="8"
                stroke="rgba(212,175,55,0.75)"
                strokeWidth="1"
              />
              <circle cx="8" cy="8" r="3" fill="#E8C96A" />
              <circle cx="8" cy="8" r="7" fill="rgba(212,175,55,0.22)" />
            </svg>
          </div>

          <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#D4AF37] block mb-2.5">
            03 / THE UNVEILING
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-light text-[#F5F2EB] leading-[1.06]">
            Precision Micro-Diffusion
          </h2>
          <p className="font-ui text-xs sm:text-sm leading-relaxed text-[#9A948A] mt-3 font-light">
            Our custom weighted brushed-brass atomizer releases a weightless, ultra-fine velvet cloud—engineered for uninterrupted skin dispersion.
          </p>
        </div>

        {/* PHASE 5A — Sillage & Longevity Pills (73% - 84%) | Strictly Lower-Right */}
        <div
          ref={phase5ARef}
          className="pointer-events-none absolute z-20 bottom-8 left-5 right-5 md:left-[55%] md:right-10 lg:right-14 md:bottom-[10%] md:max-w-md will-change-transform"
        >
          <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#D4AF37] block mb-3">
            04 / THE SILLAGE
          </span>
          <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
            <span className="glass-surface px-3.5 py-2 font-ui text-[10px] uppercase tracking-[0.22em] text-[#F5F2EB]">
              14+ Hour Longevity
            </span>
            <span className="glass-surface px-3.5 py-2 font-ui text-[10px] uppercase tracking-[0.22em] text-[#E8C96A]">
              Warm Amber Sillage
            </span>
          </div>
          <p className="font-display italic text-xl sm:text-2xl text-[#F5F2EB]/90">
            &ldquo;An unforgettable trail of liquid gold.&rdquo;
          </p>
        </div>

        {/* PHASE 5B — Final Conversion Lockup (85% - 100%) | Strictly Lower-Right Quadrant */}
        <div
          ref={phase5BRef}
          className={`absolute z-30 bottom-5 left-5 right-5 md:left-auto md:right-8 lg:right-14 md:bottom-[7%] md:w-[min(430px,41vw)] will-change-transform ${
            cardInteractive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="glass-surface-strong p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="flex items-start justify-between gap-4 border-b border-[#D4AF37]/15 pb-4">
              <div>
                <p className="font-ui text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                  {BRAND.name}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-normal tracking-[0.04em] text-[#F5F2EB] mt-1">
                  {BRAND.scent}
                </h2>
                <p className="font-ui text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#9A948A] mt-1.5">
                  {flagship.volumeDetail}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-display text-2xl sm:text-3xl text-[#F5F2EB]">
                  ${flagship.price}
                </span>
                <span className="block font-ui text-[9px] uppercase tracking-[0.2em] text-[#9A948A] mt-0.5">
                  Complimentary Express
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onReserveBottle(flagship)}
                className="flex-1 bg-[#D4AF37] hover:bg-[#E8C96A] text-[#070709] font-ui text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] py-3.5 px-5 transition-colors cursor-pointer"
              >
                Reserve Bottle
              </button>
              <button
                type="button"
                onClick={onExploreNotes}
                className="inline-flex items-center justify-center gap-1.5 border border-[#D4AF37]/35 hover:border-[#D4AF37] text-[#F5F2EB] font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.2em] py-3.5 px-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Scent Pyramid</span>
                <ArrowDownRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
            </div>
          </div>
        </div>

        {/* Minimal Right-Edge Vertical Progress Rail (01 to 05) */}
        <aside
          aria-label="Scroll Chapter Navigation"
          className="hidden md:flex flex-col items-end gap-4 absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-30"
        >
          {CHAPTERS.map((chap) => {
            const isActive = activeChapter === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => handleRailClick(chap.targetProgress)}
                aria-label={`Jump to chapter ${chap.num}: ${chap.label}`}
                className="group flex items-center gap-2.5 cursor-pointer py-0.5"
              >
                <span
                  className={`font-ui text-[9px] uppercase tracking-[0.24em] transition-opacity duration-300 ${
                    isActive
                      ? 'opacity-100 text-[#E8C96A]'
                      : 'opacity-0 group-hover:opacity-75 text-[#9A948A]'
                  }`}
                >
                  {chap.label}
                </span>
                <span
                  className={`font-ui text-[10px] tabular-nums tracking-[0.18em] transition-colors duration-300 ${
                    isActive ? 'text-[#D4AF37] font-semibold' : 'text-[#9A948A]/55 group-hover:text-[#F5F2EB]'
                  }`}
                >
                  {chap.num}
                </span>
                <span
                  className={`block h-[1px] transition-all duration-300 ${
                    isActive ? 'w-5 bg-[#D4AF37]' : 'w-2 bg-[#9A948A]/35 group-hover:w-3.5 group-hover:bg-[#D4AF37]/60'
                  }`}
                />
              </button>
            );
          })}
        </aside>
      </div>
    </section>
  );
}

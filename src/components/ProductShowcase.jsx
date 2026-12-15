import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Minus, Plus } from 'lucide-react';
import { BRAND, PRODUCTS } from '../data/fragranceData';

gsap.registerPlugin(ScrollTrigger);

export default function ProductShowcase({ onAddToCart }) {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);

  const [selectedId, setSelectedId] = useState(PRODUCTS[0].id);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !sectionRef.current || !imageWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { y: 18 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAdd = () => {
    onAddToCart(selectedProduct, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative bg-[#070709] py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-12 border-t border-[#D4AF37]/12"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Studio Flacon Visual */}
        <div className="lg:col-span-7">
          <div
            ref={imageWrapRef}
            className="relative overflow-hidden border border-[#D4AF37]/20 bg-[#070709] aspect-[16/10] will-change-transform"
          >
            <img
              src={selectedProduct.image}
              alt={`${selectedProduct.name} ${selectedProduct.size} studio presentation`}
              className="w-full h-full object-cover object-center transition-opacity duration-500"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, #070709 0%, transparent 25%), linear-gradient(to bottom, #070709 0%, transparent 18%)',
              }}
            />
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between">
              <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#E8C96A]">
                {selectedProduct.tag}
              </span>
              <span className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#9A948A]">
                {BRAND.batch}
              </span>
            </div>
          </div>
        </div>

        {/* Right Interactive Selector */}
        <div className="lg:col-span-5">
          <span className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] block mb-3">
            THE COLLECTION
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-[#F5F2EB] leading-[1.05]">
            {BRAND.scent}
          </h2>
          <p className="font-display italic text-xl text-[#9A948A] mt-1.5">
            {selectedProduct.subtitle}
          </p>

          <p className="font-ui text-xs sm:text-sm text-[#9A948A] leading-relaxed mt-5 font-light">
            {selectedProduct.description}
          </p>

          {/* Volume Variant Switcher */}
          <div className="mt-8">
            <span className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#9A948A] block mb-3">
              SELECT EDITION
            </span>
            <div className="grid grid-cols-3 gap-3">
              {PRODUCTS.map((variant) => {
                const active = variant.id === selectedId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedId(variant.id)}
                    className={`p-4 text-left border transition-all duration-300 cursor-pointer ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                        : 'border-[#D4AF37]/18 bg-[#121114]/65 hover:border-[#D4AF37]/45'
                    }`}
                  >
                    <span className="block font-ui text-[11px] uppercase tracking-[0.18em] text-[#F5F2EB]">
                      {variant.size}
                    </span>
                    <span className="block font-display text-xl text-[#E8C96A] mt-1">
                      ${variant.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price + Quantity Stepper + Add to Bag */}
          <div className="mt-8 pt-6 border-t border-[#D4AF37]/15">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#9A948A] block">
                  TOTAL ALLOCATION
                </span>
                <span className="font-display text-3xl text-[#F5F2EB] tabular-nums">
                  ${selectedProduct.price * quantity}
                </span>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center border border-[#D4AF37]/25 bg-[#121114]/65">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 text-[#9A948A] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center font-ui text-xs text-[#F5F2EB] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="p-3 text-[#9A948A] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="w-full bg-[#D4AF37] hover:bg-[#E8C96A] text-[#070709] font-ui text-[11px] font-semibold uppercase tracking-[0.24em] py-4 px-6 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add to Bag — ${selectedProduct.price * quantity}</span>
              )}
            </button>

            <p className="font-ui text-[10px] tracking-[0.18em] uppercase text-[#9A948A] text-center mt-4">
              Includes 2ml complimentary tester vial before unsealing flacon
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

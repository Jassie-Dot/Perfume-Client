import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Gift,
  Lock,
  Minus,
  Plus,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { BRAND } from '../data/fragranceData';

const COMPLIMENTARY_SAMPLES = ['Santal Velours 2ml', 'Ambre Fumé 2ml', 'Iris Nocturne 2ml'];

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [step, setStep] = useState('bag'); // 'bag' | 'checkout' | 'confirmed'
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [sampleChoice, setSampleChoice] = useState(COMPLIMENTARY_SAMPLES[0]);
  const [giftWrap, setGiftWrap] = useState(true);

  const [shippingName, setShippingName] = useState('');
  const [shippingEmail, setShippingEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const freeShippingThreshold = 150;
  const shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 18;
  const total = Math.max(0, subtotal - discount + shippingFee);
  const progressPct = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleaned = promoCode.trim().toUpperCase();
    if (cleaned === 'ATELIER10' || cleaned === 'NOCTURNE10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Try code ATELIER10 for 10% collector privilege');
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setStep('confirmed');
    window.setTimeout(() => {
      onClearCart();
      setPromoApplied(false);
      setPromoCode('');
    }, 250);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#141210]/60 backdrop-blur-sm"
          />

          {/* Slide-over Light Luxury Drawer */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="absolute top-0 right-0 h-full w-full max-w-md bg-[#FAF7F2] text-[#141210] border-l border-[#141210]/12 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 h-[76px] border-b border-[#141210]/10 shrink-0 bg-white">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    aria-label="Back to bag"
                    className="p-1.5 text-[#6E665C] hover:text-[#141210] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <div>
                  <span className="font-ui text-[9px] uppercase tracking-[0.28em] text-[#9E7822] block">
                    {BRAND.name}
                  </span>
                  <h2 className="font-display text-2xl font-normal text-[#141210]">
                    {step === 'bag'
                      ? 'Private Bag'
                      : step === 'checkout'
                      ? 'Express Checkout'
                      : 'Allocation Confirmed'}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="p-2 text-[#6E665C] hover:text-[#141210] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Complimentary Express Threshold Progress Bar */}
            {step === 'bag' && items.length > 0 && (
              <div className="px-6 sm:px-8 py-3 bg-[#F2ECE1] border-b border-[#141210]/8 shrink-0">
                <div className="flex items-center justify-between text-[10px] font-ui uppercase tracking-[0.18em] text-[#141210] mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#9E7822]" />
                    {subtotal >= freeShippingThreshold
                      ? 'Complimentary 2-Day Air Courier Unlocked'
                      : `Add $${freeShippingThreshold - subtotal} for Complimentary Courier`}
                  </span>
                  <span className="text-[#9E7822] tabular-nums">{progressPct}%</span>
                </div>
                <div className="h-[2px] w-full bg-[#141210]/10 overflow-hidden">
                  <div
                    className="h-full bg-[#9E7822] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Main Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
              {step === 'confirmed' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <CheckCircle2 className="w-11 h-11 text-[#9E7822] mb-5 stroke-[1.35]" />
                  <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#9E7822] mb-2">
                    DISPATCH QUEUED • GRASSE CELLAR
                  </span>
                  <h3 className="font-display text-3xl text-[#141210]">
                    Thank You{shippingName ? `, ${shippingName.split(' ')[0]}` : ''}
                  </h3>
                  <p className="font-ui text-xs text-[#6E665C] leading-relaxed mt-3 max-w-xs">
                    Allocation reference <span className="text-[#141210] font-semibold">#MN-2026-884</span> has been confirmed with your complimentary{' '}
                    <span className="text-[#141210]">{sampleChoice}</span> tester vial.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-8 bg-[#141210] hover:bg-[#9E7822] text-[#FAF7F2] font-ui text-[10px] uppercase tracking-[0.24em] px-7 py-3.5 transition-colors cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-display italic text-3xl text-[#141210]">
                    Your private bag is empty.
                  </p>
                  <p className="font-ui text-xs text-[#6E665C] mt-2 max-w-xs">
                    Explore our Collection or configure a bespoke engraved Liquid Obsidian flacon.
                  </p>
                </div>
              ) : step === 'checkout' ? (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-5">
                  <div className="bg-white border border-[#141210]/10 p-4 space-y-2">
                    <span className="font-ui text-[9px] uppercase tracking-[0.24em] text-[#9E7822] block">
                      Allocation Summary
                    </span>
                    <div className="flex justify-between text-xs text-[#6E665C]">
                      <span>{items.reduce((s, i) => s + i.quantity, 0)} Item(s) + {sampleChoice}</span>
                      <span className="font-medium text-[#141210]">${total}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C] block">
                      1. Courier Destination
                    </span>
                    <input
                      type="text"
                      required
                      value={shippingName}
                      onChange={(e) => setShippingName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full bg-white border border-[#141210]/15 px-3.5 py-2.5 font-ui text-xs text-[#141210] focus:border-[#9E7822] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={shippingEmail}
                      onChange={(e) => setShippingEmail(e.target.value)}
                      placeholder="Email for Tracking & Certificate"
                      className="w-full bg-white border border-[#141210]/15 px-3.5 py-2.5 font-ui text-xs text-[#141210] focus:border-[#9E7822] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Street Address"
                      className="w-full bg-white border border-[#141210]/15 px-3.5 py-2.5 font-ui text-xs text-[#141210] focus:border-[#9E7822] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={shippingCity}
                      onChange={(e) => setShippingCity(e.target.value)}
                      placeholder="City, Postal Code & Country"
                      className="w-full bg-white border border-[#141210]/15 px-3.5 py-2.5 font-ui text-xs text-[#141210] focus:border-[#9E7822] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#6E665C] flex items-center justify-between">
                      <span>2. Payment Method</span>
                      <span className="inline-flex items-center gap-1 text-[#9E7822]">
                        <Lock className="w-3 h-3" /> Encrypted Demo
                      </span>
                    </span>
                    <div className="bg-white border border-[#9E7822]/40 p-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <CreditCard className="w-4 h-4 text-[#9E7822]" />
                        <span className="font-ui text-xs text-[#141210]">
                          Private Client Card •••• 4242
                        </span>
                      </div>
                      <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-[#9E7822]">
                        Verified
                      </span>
                    </div>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  {/* Bag Line Items */}
                  <ul className="space-y-5">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className="flex gap-4 pb-5 border-b border-[#141210]/10"
                      >
                        <div className="w-20 h-24 bg-[#F2ECE1] border border-[#141210]/10 shrink-0 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-display text-xl text-[#141210] leading-tight">
                                {item.name}
                              </h3>
                              <p className="font-ui text-[10px] uppercase tracking-[0.18em] text-[#6E665C] mt-0.5">
                                {item.size} • {item.subtitle}
                              </p>
                              {item.engraving && (
                                <span className="inline-flex items-center gap-1 mt-1 bg-[#F2ECE1] px-2 py-0.5 font-ui text-[9px] uppercase tracking-[0.18em] text-[#9E7822]">
                                  <Sparkles className="w-2.5 h-2.5" /> Engraved: {item.engraving}
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#6E665C] hover:text-[#141210] transition-colors cursor-pointer p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-[#141210]/15 bg-white">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                                className="px-2.5 py-1.5 text-[#6E665C] hover:text-[#141210] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 font-ui text-xs text-[#141210] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                                className="px-2.5 py-1.5 text-[#6E665C] hover:text-[#141210] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-display text-xl text-[#141210] tabular-nums">
                              ${item.price * item.quantity}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Complimentary 2ml Sample Selector */}
                  <div className="bg-white border border-[#141210]/10 p-4 space-y-2.5">
                    <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#9E7822] block">
                      Complimentary 2ml Tester Vial
                    </span>
                    <select
                      value={sampleChoice}
                      onChange={(e) => setSampleChoice(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#141210]/12 px-3 py-2 font-ui text-xs text-[#141210] focus:outline-none"
                    >
                      {COMPLIMENTARY_SAMPLES.map((s) => (
                        <option key={s} value={s}>
                          {s} — Included Free
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Gift Wrap Toggle */}
                  <button
                    type="button"
                    onClick={() => setGiftWrap((g) => !g)}
                    className="w-full flex items-center justify-between bg-white border border-[#141210]/10 p-3.5 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <Gift className="w-4 h-4 text-[#9E7822]" />
                      <span className="font-ui text-xs text-[#141210]">
                        Linen Gift Coffret &amp; Handwritten Card
                      </span>
                    </div>
                    <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-[#9E7822]">
                      {giftWrap ? 'Included' : 'Add Free'}
                    </span>
                  </button>

                  {/* Privilege Code */}
                  <form onSubmit={handleApplyPromo} className="space-y-1.5">
                    <div className="flex gap-2">
                      <div className="relative flex-1 flex items-center bg-white border border-[#141210]/15 px-3">
                        <Tag className="w-3.5 h-3.5 text-[#9E7822] mr-2 shrink-0" />
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="Privilege code (ATELIER10)"
                          className="w-full bg-transparent py-2 font-ui text-xs text-[#141210] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="border border-[#141210]/20 hover:border-[#9E7822] px-4 font-ui text-[10px] uppercase tracking-[0.2em] text-[#141210] cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && (
                      <p className="font-ui text-[11px] text-[#9E7822]">{promoError}</p>
                    )}
                    {promoApplied && (
                      <p className="font-ui text-[11px] text-[#9E7822]">
                        ATELIER10 applied — 10% collector privilege (-${discount})
                      </p>
                    )}
                  </form>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {step !== 'confirmed' && items.length > 0 && (
              <div className="border-t border-[#141210]/12 px-6 sm:px-8 py-5 bg-white shrink-0 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#6E665C]">
                    <span className="font-ui uppercase tracking-[0.18em] text-[10px]">
                      Express Courier
                    </span>
                    <span className="font-ui uppercase tracking-[0.18em] text-[10px] text-[#9E7822]">
                      {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                    </span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-[#9E7822]">
                      <span className="font-ui uppercase tracking-[0.18em] text-[10px]">
                        Privilege (10%)
                      </span>
                      <span className="tabular-nums">-${discount}</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between pt-2 border-t border-[#141210]/8">
                    <span className="font-ui text-xs uppercase tracking-[0.22em] text-[#141210] font-semibold">
                      Total
                    </span>
                    <span className="font-display text-3xl text-[#141210] tabular-nums">
                      ${total}
                    </span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full bg-[#141210] hover:bg-[#9E7822] text-[#FAF7F2] font-ui text-[11px] font-semibold uppercase tracking-[0.24em] py-4 px-6 transition-colors cursor-pointer"
                  >
                    Proceed to Checkout — ${total}
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="w-full bg-[#9E7822] hover:bg-[#141210] text-[#FAF7F2] font-ui text-[11px] font-semibold uppercase tracking-[0.24em] py-4 px-6 transition-colors cursor-pointer"
                  >
                    Complete Allocation — ${total}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

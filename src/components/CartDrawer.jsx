import React, { useEffect, useState } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../data/fragranceData';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCheckout = () => {
    setOrderPlaced(true);
    window.setTimeout(() => {
      onClearCart();
    }, 300);
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 transition-opacity duration-500 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />

      {/* Slide-over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        data-lenis-prevent
        className={`absolute top-0 right-0 h-full w-full max-w-md bg-[#0B0A0D] border-l border-[#D4AF37]/20 flex flex-col transition-transform duration-500 ease-out will-change-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 h-[76px] border-b border-[#D4AF37]/15 shrink-0">
          <div>
            <span className="font-ui text-[9px] uppercase tracking-[0.28em] text-[#D4AF37] block">
              {BRAND.name}
            </span>
            <h2 className="font-display text-2xl font-light text-[#F5F2EB]">
              Private Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="p-2 text-[#9A948A] hover:text-[#F5F2EB] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-10 h-10 text-[#D4AF37] mb-5 stroke-[1.25]" />
              <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#D4AF37] mb-2">
                ALLOCATION CONFIRMED
              </span>
              <h3 className="font-display text-3xl font-light text-[#F5F2EB]">
                Reservation Received
              </h3>
              <p className="font-ui text-xs text-[#9A948A] leading-relaxed mt-3 max-w-xs font-light">
                Reference <span className="text-[#F5F2EB]">#MN-014-882</span> has been queued for hand-engraving and complimentary courier dispatch from Grasse.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-8 border border-[#D4AF37]/40 hover:border-[#D4AF37] text-[#F5F2EB] font-ui text-[10px] uppercase tracking-[0.24em] px-6 py-3 transition-colors cursor-pointer"
              >
                Return to Atelier
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-display italic text-2xl text-[#9A948A]">
                Your private bag is empty.
              </p>
              <p className="font-ui text-xs text-[#9A948A]/75 mt-2 max-w-xs font-light">
                Reserve a flacon of Liquid Obsidian Extrait or explore the Atelier Discovery Trio.
              </p>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 pb-6 border-b border-[#D4AF37]/12"
                >
                  <div className="w-20 h-24 bg-[#070709] border border-[#D4AF37]/20 shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-xl text-[#F5F2EB] leading-tight">
                          {item.name}
                        </h3>
                        <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#9A948A] mt-0.5">
                          {item.size} • {item.subtitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#9A948A]/70 hover:text-[#D4AF37] transition-colors cursor-pointer p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-[#D4AF37]/25">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          className="px-2.5 py-1.5 text-[#9A948A] hover:text-[#F5F2EB] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 font-ui text-xs text-[#F5F2EB] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          className="px-2.5 py-1.5 text-[#9A948A] hover:text-[#F5F2EB] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-display text-xl text-[#E8C96A] tabular-nums">
                        ${item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {!orderPlaced && items.length > 0 && (
          <div className="border-t border-[#D4AF37]/18 px-6 sm:px-8 py-6 bg-[#070709]/80 shrink-0">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-ui uppercase tracking-[0.2em] text-[#9A948A]">
                Complimentary Express Courier
              </span>
              <span className="font-ui uppercase tracking-[0.2em] text-[#D4AF37]">
                Included
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-3 mb-6">
              <span className="font-ui text-xs uppercase tracking-[0.24em] text-[#F5F2EB]">
                Subtotal
              </span>
              <span className="font-display text-3xl text-[#F5F2EB] tabular-nums">
                ${subtotal}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-[#D4AF37] hover:bg-[#E8C96A] text-[#070709] font-ui text-[11px] font-semibold uppercase tracking-[0.24em] py-4 px-6 transition-colors cursor-pointer"
            >
              Complete Reservation
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

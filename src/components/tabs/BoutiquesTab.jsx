import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Check, ChevronDown, Clock, MapPin, Phone } from 'lucide-react';
import { BOUTIQUES } from '../../data/fragranceData';

const FAQS = [
  {
    q: 'How does the 2ml Sample-First Guarantee work?',
    a: 'Every 50ml, 100ml, or 200ml flacon ships with a complimentary matching 2ml glass vial outside the sealed linen box. Wear the sample for up to 30 days; if the scent does not harmonize with your skin, return the unopened full flacon for a complimentary refund.',
  },
  {
    q: 'How long does complimentary monogram engraving take?',
    a: 'Our Paris and Grasse artisans hand-stamp your three-initial brass plaque within 24 hours of order placement, adding zero delay to our 2-day insured air courier dispatch.',
  },
  {
    q: 'Can I redeem my Discovery Coffret credit online?',
    a: 'Yes. Every Atelier Discovery Coffret includes a $55 private allocation code applicable toward any 50ml, 100ml, or 200ml Extrait de Parfum within 90 days.',
  },
];

export default function BoutiquesTab() {
  const [selectedCity, setSelectedCity] = useState(BOUTIQUES[0].city);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [date, setDate] = useState('2026-12-22');
  const [booked, setBooked] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleBook = (e) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;
    setBooked(true);
  };

  return (
    <div className="space-y-14">
      {/* Salon Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BOUTIQUES.map((salon) => (
          <article
            key={salon.city}
            className="light-card light-card-hover p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#9E7822] font-medium">
                  {salon.city}
                </span>
                <MapPin className="w-4 h-4 text-[#9E7822]" />
              </div>
              <h3 className="font-display text-3xl text-[#141210] mt-2">{salon.title}</h3>
              <p className="font-ui text-xs text-[#6E665C] mt-2">{salon.address}</p>

              <div className="flex flex-wrap gap-4 mt-4 text-[11px] font-ui text-[#6E665C]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#9E7822]" /> {salon.hours}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#9E7822]" /> {salon.phone}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#141210]/8 flex flex-wrap gap-2">
              {salon.services.map((srv) => (
                <span
                  key={srv}
                  className="bg-[#FAF7F2] border border-[#141210]/8 px-2.5 py-1 font-ui text-[9px] uppercase tracking-[0.16em] text-[#141210]"
                >
                  {srv}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Private Appointment Booking + Client Care FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Private Appointment Form */}
        <div className="lg:col-span-6 bg-[#F2ECE1] border border-[#141210]/10 p-7 sm:p-9">
          <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#9E7822] flex items-center gap-2 mb-2">
            <Calendar className="w-3.5 h-3.5" />
            PRIVATE OLFACTORY CONSULTATION
          </span>
          <h3 className="font-display text-3xl text-[#141210]">
            Reserve a 45-Minute Salon Sitting
          </h3>

          {booked ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 bg-white border border-[#9E7822]/40 p-6 space-y-3"
            >
              <div className="inline-flex items-center gap-2 font-ui text-[10px] uppercase tracking-[0.24em] text-[#9E7822]">
                <Check className="w-4 h-4" />
                <span>Invitation Confirmed</span>
              </div>
              <p className="font-display text-2xl text-[#141210]">
                {selectedCity} Salon • {date}
              </p>
              <p className="font-ui text-xs text-[#6E665C] leading-relaxed">
                Our Head Perfumer Concierge has sent private itinerary details to{' '}
                <span className="text-[#141210] font-medium">{guestEmail}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBooked(false);
                  setGuestName('');
                  setGuestEmail('');
                }}
                className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#9E7822] underline cursor-pointer pt-2"
              >
                Book Another Appointment
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleBook} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-ui text-[10px] uppercase tracking-[0.2em] text-[#6E665C] mb-1.5">
                    Select Salon
                  </label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full bg-white border border-[#141210]/15 px-3.5 py-2.5 font-ui text-xs text-[#141210] focus:border-[#9E7822] focus:outline-none"
                  >
                    {BOUTIQUES.map((b) => (
                      <option key={b.city} value={b.city}>
                        {b.city} — {b.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-ui text-[10px] uppercase tracking-[0.2em] text-[#6E665C] mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white border border-[#141210]/15 px-3.5 py-2.5 font-ui text-xs text-[#141210] focus:border-[#9E7822] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-white border border-[#141210]/15 px-3.5 py-2.5 font-ui text-xs text-[#141210] placeholder:text-[#6E665C]/65 focus:border-[#9E7822] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full bg-white border border-[#141210]/15 px-3.5 py-2.5 font-ui text-xs text-[#141210] placeholder:text-[#6E665C]/65 focus:border-[#9E7822] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#141210] hover:bg-[#9E7822] text-[#FAF7F2] font-ui text-[10px] font-semibold uppercase tracking-[0.24em] py-3.5 px-6 transition-colors cursor-pointer"
              >
                Request Private Sitting
              </button>
            </form>
          )}
        </div>

        {/* Client Care & Policies Accordion */}
        <div className="lg:col-span-6 light-card p-7 sm:p-9">
          <span className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#9E7822] block mb-2">
            CLIENT CARE &amp; GUARANTEES
          </span>
          <h3 className="font-display text-3xl text-[#141210] mb-6">
            Atelier Standards
          </h3>

          <div className="divide-y divide-[#141210]/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-xl text-[#141210]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9E7822] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="font-ui text-xs text-[#6E665C] leading-relaxed pt-2.5">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCheck,
  Clock,
  ExternalLink,
  MessageCircle,
  Rocket,
  Scissors,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { buildAgencyLaunchUrl } from './AgencyTopBar';

export default function WhatsAppPreviewModal({
  isOpen,
  onClose,
  name,
  city,
  phone,
  preset,
  initialService,
  initialSlot,
}) {
  const serviceOptions = preset.servicesSection.items.map((item) => item.title);
  const slotOptions = preset.booking.slots;
  const stylistOptions = preset.booking.stylists || [];

  const [customerName, setCustomerName] = useState('Priya Sharma');
  const [selectedService, setSelectedService] = useState(
    initialService || serviceOptions[0]
  );
  const [preferredDate, setPreferredDate] = useState('This Saturday');
  const [selectedSlot, setSelectedSlot] = useState(initialSlot || slotOptions[0]);
  const [selectedStylist, setSelectedStylist] = useState(stylistOptions[0] || '');
  const [notes, setNotes] = useState('');
  const [simulatedSent, setSimulatedSent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedService(initialService || serviceOptions[0]);
      setSelectedSlot(initialSlot || slotOptions[0]);
      setSelectedStylist(stylistOptions[0] || '');
      setSimulatedSent(false);
    }
  }, [isOpen, initialService, initialSlot, preset.key]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedCustomer = customerName.trim() || 'Your Customer';
  const liveWhatsAppMessage = [
    `Hello ${name} (${city})! 👋`,
    `I would like to book / enquire via your website:`,
    `• Name: ${trimmedCustomer}`,
    `• Service: ${selectedService}`,
    stylistOptions.length > 0 && selectedStylist
      ? `• Stylist / Specialist: ${selectedStylist}`
      : null,
    `• Preferred Day: ${preferredDate}`,
    `• Slot / Type: ${selectedSlot}`,
    notes.trim() ? `• Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const digitsOnlyPhone = (phone || '').replace(/\D/g, '');
  const hasRealPhone = digitsOnlyPhone.length >= 10 && !phone.includes('[');
  const directWhatsAppUrl = hasRealPhone
    ? `https://wa.me/${digitsOnlyPhone}?text=${encodeURIComponent(liveWhatsAppMessage)}`
    : null;

  const launchUrl = buildAgencyLaunchUrl(phone, name);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white text-neutral-900 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Interactive Preview Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-neutral-100 bg-[#075E54] px-5 py-4 text-white">
          <div>
            <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-100">
              <Sparkles className="h-3 w-3" />
              <span>Interactive WhatsApp Booking Demo</span>
            </div>
            <h3 id="whatsapp-modal-title" className="text-base font-bold sm:text-lg">
              {preset.booking.modalTitle}
            </h3>
            <p className="mt-0.5 text-xs text-emerald-100/90">
              {preset.booking.modalSubtitle(name, city)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking preview"
            className="rounded-full bg-white/15 p-1.5 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {/* Customer Input Fields */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                <User className="h-3.5 w-3.5 text-emerald-700" />
                Customer Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  setSimulatedSent(false);
                }}
                placeholder="Enter customer name"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                <Calendar className="h-3.5 w-3.5 text-emerald-700" />
                Preferred Day
              </label>
              <input
                type="text"
                value={preferredDate}
                onChange={(e) => {
                  setPreferredDate(e.target.value);
                  setSimulatedSent(false);
                }}
                placeholder="e.g. Tomorrow / Sat"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className={stylistOptions.length > 0 ? 'grid gap-3 sm:grid-cols-2' : ''}>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-neutral-700">
                Selected Service / Ritual
              </label>
              <select
                value={selectedService}
                onChange={(e) => {
                  setSelectedService(e.target.value);
                  setSimulatedSent(false);
                }}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-medium focus:border-emerald-600 focus:bg-white focus:outline-none"
              >
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {stylistOptions.length > 0 && (
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                  <Scissors className="h-3.5 w-3.5 text-emerald-700" />
                  Specialist Preference
                </label>
                <select
                  value={selectedStylist}
                  onChange={(e) => {
                    setSelectedStylist(e.target.value);
                    setSimulatedSent(false);
                  }}
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-medium focus:border-emerald-600 focus:bg-white focus:outline-none"
                >
                  {stylistOptions.map((stylist) => (
                    <option key={stylist} value={stylist}>
                      {stylist}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
              <Clock className="h-3.5 w-3.5 text-emerald-700" />
              Preferred Slot / Consultation Type
            </label>
            <div className="flex flex-wrap gap-2">
              {slotOptions.map((slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setSelectedSlot(slot);
                      setSimulatedSent(false);
                    }}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-emerald-700 bg-emerald-700 text-white'
                        : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-700">
              Optional Customer Note
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setSimulatedSent(false);
              }}
              placeholder={preset.booking.notesPlaceholder}
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Live WhatsApp Chat Bubble Preview */}
          <div className="overflow-hidden rounded-2xl border border-emerald-200 bg-[#EFEAE2]">
            <div className="flex items-center justify-between bg-[#008069] px-3.5 py-2 text-xs text-white">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-300" />
                <span className="truncate font-semibold">
                  To: {name} • {city}
                </span>
              </div>
              <span className="shrink-0 text-[10px] text-emerald-100">
                Live WhatsApp Preview
              </span>
            </div>

            <div className="p-3.5">
              <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-xs bg-[#D9FDD3] px-3.5 py-2.5 text-xs leading-relaxed text-neutral-800 shadow-xs">
                <pre className="whitespace-pre-wrap font-sans">{liveWhatsAppMessage}</pre>
                <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-neutral-500">
                  <span>Just now</span>
                  <CheckCheck className="h-3.5 w-3.5 text-sky-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Feedback & Actions */}
          {simulatedSent ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-950">
              <p className="font-semibold">
                Booking Preview Ready — Zero Friction for Customers!
              </p>
              <p className="mt-1 text-emerald-800">
                Once live, tapping WhatsApp opens your business chat directly with{' '}
                {trimmedCustomer}&apos;s selected service and time slot pre-filled.
              </p>
            </div>
          ) : null}

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            {directWhatsAppUrl ? (
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSimulatedSent(true)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-neutral-950 shadow-sm transition hover:bg-[#1ebe5b] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book Directly on WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setSimulatedSent(true)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-neutral-950 shadow-sm transition hover:bg-[#1ebe5b] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {simulatedSent ? 'Preview Sent ✓' : 'Test Customer WhatsApp Send'}
                </span>
              </button>
            )}

            <a
              href={launchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              <Rocket className="h-4 w-4 text-emerald-400" />
              <span>Launch With Levira</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

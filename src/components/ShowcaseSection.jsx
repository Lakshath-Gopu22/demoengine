import { ArrowRight, CalendarCheck, Clock, MessageCircle, Sparkles } from 'lucide-react';
import SmartImage from './SmartImage';

export default function ShowcaseSection({ name, city, preset, onOpenBooking }) {
  const { showcaseSection, theme } = preset;

  if (showcaseSection.type === 'salon-atelier') {
    return (
      <section
        id="showcase"
        className={`border-y ${theme.border} ${theme.surfaceBg} py-14 sm:py-20`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${theme.badgeBg}`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {showcaseSection.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {showcaseSection.title(name, city)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed opacity-80 sm:text-base">
                {showcaseSection.subtitle(city)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition active:scale-[0.98] ${theme.accentButton}`}
            >
              <MessageCircle className="h-4 w-4" />
              <span>{showcaseSection.ctaLabel}</span>
            </button>
          </div>

          {/* 3-Card Luxury Salon Lookbook */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {showcaseSection.items.map((item) => (
              <article
                key={item.title}
                className={`group overflow-hidden rounded-2xl border ${theme.border} ${theme.cardBg} shadow-xs transition hover:shadow-lg`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed opacity-75 sm:text-sm">
                    {item.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({ service: preset.servicesSection.items[0].title })
                    }
                    className={`mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold ${theme.accentText} transition hover:underline`}
                  >
                    <span>Book This Ritual on WhatsApp</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Salon Hours & Quick WhatsApp Slot Picker */}
          <div
            className={`mt-8 grid gap-6 rounded-3xl border ${theme.border} ${theme.cardBg} p-5 sm:p-7 lg:grid-cols-12 lg:items-center`}
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2">
                <Clock className={`h-4 w-4 ${theme.accentText}`} />
                <h3 className="font-display text-2xl font-bold">
                  Salon Hours &amp; Instant Slot Booking
                </h3>
              </div>
              <div className={`mt-4 divide-y ${theme.border} rounded-2xl border ${theme.border} ${theme.surfaceBg}`}>
                {showcaseSection.hours.map((row) => (
                  <div
                    key={row.day}
                    className="flex flex-col justify-between gap-1 px-4 py-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-bold">{row.day}</p>
                      <p className="text-xs opacity-75">{row.time}</p>
                    </div>
                    <span
                      className={`inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${theme.accentSoftBg} ${theme.accentSoftText}`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider opacity-70">
                Tap a Time Slot to Book via WhatsApp
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {showcaseSection.quickSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => onOpenBooking({ slot })}
                    className={`inline-flex items-center gap-1.5 rounded-full border ${theme.border} ${theme.surfaceBg} px-3.5 py-2 text-xs font-semibold transition hover:opacity-90 active:scale-[0.98]`}
                  >
                    <CalendarCheck className={`h-3.5 w-3.5 ${theme.accentText}`} />
                    <span>{slot}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-sm transition active:scale-[0.98] ${theme.accentButton}`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>Reserve Your Preferred Slot</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (showcaseSection.type === 'hours') {
    return (
      <section
        id="showcase"
        className={`border-y ${theme.border} ${theme.surfaceBg} py-14 sm:py-20`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Visual Clinic Stack */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              <div className="col-span-2 overflow-hidden rounded-2xl shadow-md">
                <SmartImage
                  src={showcaseSection.image}
                  alt={showcaseSection.imageAlt}
                  className="h-56 w-full object-cover sm:h-64"
                />
              </div>
              <div className="col-span-2 overflow-hidden rounded-2xl shadow-md">
                <SmartImage
                  src={showcaseSection.secondaryImage}
                  alt={showcaseSection.secondaryImageAlt}
                  className="h-40 w-full object-cover sm:h-44"
                />
              </div>
            </div>

            {/* Clinic Hours & Instant Slots */}
            <div className="lg:col-span-7">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${theme.badgeBg}`}
              >
                <Clock className="h-3.5 w-3.5" />
                {showcaseSection.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {showcaseSection.title(name, city)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed opacity-80 sm:text-base">
                {showcaseSection.subtitle(city)}
              </p>

              <div className={`mt-6 divide-y ${theme.border} rounded-2xl border ${theme.border} ${theme.cardBg} shadow-xs`}>
                {showcaseSection.hours.map((row) => (
                  <div
                    key={row.day}
                    className="flex flex-col justify-between gap-1.5 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5"
                  >
                    <div>
                      <p className="text-sm font-bold">{row.day}</p>
                      <p className="text-xs opacity-75 sm:text-sm">{row.time}</p>
                    </div>
                    <span
                      className={`inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${theme.accentSoftBg} ${theme.accentSoftText}`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Instant Slot Selection */}
              <div className="mt-6">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider opacity-70">
                  Tap a Slot to Preview Instant WhatsApp Booking
                </p>
                <div className="flex flex-wrap gap-2">
                  {showcaseSection.quickSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => onOpenBooking({ slot })}
                      className={`inline-flex items-center gap-1.5 rounded-full border ${theme.border} ${theme.cardBg} px-3.5 py-2 text-xs font-semibold transition hover:shadow-xs active:scale-[0.98]`}
                    >
                      <CalendarCheck className={`h-3.5 w-3.5 ${theme.accentText}`} />
                      <span>{slot}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking()}
                className={`mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition active:scale-[0.98] ${theme.accentButton}`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>{showcaseSection.ctaLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Gallery (Bridal) or Portfolio (Interiors)
  return (
    <section
      id="showcase"
      className={`border-y ${theme.border} ${theme.surfaceBg} py-14 sm:py-20`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span
              className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${theme.badgeBg}`}
            >
              {showcaseSection.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {showcaseSection.title(name, city)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-80 sm:text-base">
              {showcaseSection.subtitle(city)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition active:scale-[0.98] ${theme.accentButton}`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>{showcaseSection.ctaLabel}</span>
          </button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseSection.items.map((item) => (
            <article
              key={item.title}
              className={`group overflow-hidden rounded-2xl border ${theme.border} ${theme.cardBg} shadow-xs transition hover:shadow-md`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <SmartImage
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed opacity-75 sm:text-sm">
                  {item.caption || item.meta}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenBooking({ service: preset.servicesSection.items[0].title })}
                  className={`mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold ${theme.accentText} transition hover:underline`}
                >
                  <span>Enquire on WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

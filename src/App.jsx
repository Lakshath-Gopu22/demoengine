import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PhoneCall,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import AgencyTopBar, { buildAgencyLaunchUrl } from './components/AgencyTopBar';
import Navbar from './components/Navbar';
import ShowcaseSection from './components/ShowcaseSection';
import SmartImage from './components/SmartImage';
import WhatsAppPreviewModal from './components/WhatsAppPreviewModal';
import {
  DEFAULT_CONFIG,
  getMonogram,
  resolveNichePreset,
} from './data/presets';

function getMetaDefault(metaName) {
  if (typeof document === 'undefined') return '';
  const el = document.querySelector(`meta[name="${metaName}"]`);
  return el?.getAttribute('content')?.trim() || '';
}

function parseClientConfig() {
  if (typeof window === 'undefined') return DEFAULT_CONFIG;
  const params = new URLSearchParams(window.location.search);

  const rawName = params.get('name');
  const rawCity = params.get('city');
  const rawNiche = params.get('niche');
  const rawPhone = params.get('phone');

  const metaName = getMetaDefault('default-name');
  const metaCity = getMetaDefault('default-city');
  const metaNiche = getMetaDefault('default-niche');
  const metaPhone = getMetaDefault('default-phone');

  return {
    name: rawName && rawName.trim() ? rawName.trim() : metaName || DEFAULT_CONFIG.name,
    city: rawCity && rawCity.trim() ? rawCity.trim() : metaCity || DEFAULT_CONFIG.city,
    niche: rawNiche && rawNiche.trim() ? rawNiche.trim() : metaNiche || DEFAULT_CONFIG.niche,
    phone: rawPhone && rawPhone.trim() ? rawPhone.trim() : metaPhone || DEFAULT_CONFIG.phone,
  };
}

export default function App() {
  const config = useMemo(() => parseClientConfig(), []);
  const { name, city, niche, phone } = config;
  const preset = useMemo(() => resolveNichePreset(niche), [niche]);
  const { theme } = preset;

  const [modalState, setModalState] = useState({
    isOpen: false,
    service: null,
    slot: null,
  });

  useEffect(() => {
    document.title = `${name} • ${city} | Concept Preview by Levira Technologies`;
  }, [name, city]);

  const openBookingModal = ({ service = null, slot = null } = {}) => {
    setModalState({
      isOpen: true,
      service,
      slot,
    });
  };

  const closeBookingModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const monogram = getMonogram(name);
  const agencyLaunchUrl = buildAgencyLaunchUrl(phone, name);

  return (
    <div
      id="top"
      className={`min-h-screen w-full overflow-x-hidden ${theme.pageBg}`}
    >
      {/* 1. Sticky Agency Preview Conversion Bar */}
      <AgencyTopBar name={name} phone={phone} />

      {/* 2. Client Brand Navigation */}
      <Navbar
        name={name}
        city={city}
        preset={preset}
        onOpenBooking={openBookingModal}
      />

      <main>
        {/* 3. Hero Section */}
        <section className={`relative overflow-hidden py-10 sm:py-16 lg:py-20 ${theme.heroGlow}`}>
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            <div className="animate-fade-up lg:col-span-7">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${theme.badgeBg}`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {preset.hero.eyebrow(city)}
              </span>

              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                {preset.hero.headline(name, city)}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-80 sm:text-base lg:text-lg">
                {preset.hero.subheadline(name, city)}
              </p>

              {/* Hero CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-md transition active:scale-[0.98] ${theme.accentBg} ${theme.accentHover} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${theme.ctaRing}`}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{preset.hero.primaryCta}</span>
                </button>

                <a
                  href="#showcase"
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full border ${theme.border} ${theme.cardBg} px-6 py-3.5 text-sm font-semibold transition hover:shadow-xs`}
                >
                  <span>{preset.hero.secondaryCta}</span>
                  <ArrowDownRight className="h-4 w-4 opacity-70" />
                </a>
              </div>

              {/* Trust Highlights */}
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
                {preset.hero.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium opacity-85 sm:text-sm"
                  >
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${theme.accentText}`} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="relative lg:col-span-5">
              <div
                className={`relative overflow-hidden rounded-3xl border ${theme.border} shadow-xl`}
              >
                <div className="aspect-[4/4.6] w-full sm:aspect-[4/4.2]">
                  <SmartImage
                    src={preset.hero.heroImage}
                    alt={preset.hero.heroImageAlt}
                    eager
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${theme.heroOverlay}`}
                />

                {/* Bottom Overlay Badge inside Hero Image */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-black/45 p-3.5 text-white backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white/80">
                        {preset.badge}
                      </p>
                      <p className="truncate font-display text-lg font-bold">
                        {name} • {city}
                      </p>
                    </div>
                    <div className="shrink-0 rounded-xl bg-white/15 px-3 py-1.5 text-right">
                      <p className="text-sm font-bold leading-none">
                        {preset.hero.floatingStat.value}
                      </p>
                      <p className="mt-0.5 text-[10px] text-white/80">Verified</p>
                    </div>
                  </div>
                  <p className="mt-1.5 text-[11px] text-white/80">
                    {preset.hero.floatingStat.label(city)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Service Packages Section */}
        <section id="services" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${theme.badgeBg}`}
              >
                {preset.servicesSection.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {preset.servicesSection.title(name, city)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed opacity-80 sm:text-base">
                {preset.servicesSection.subtitle}
              </p>
            </div>

            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {preset.servicesSection.items.map((pkg) => (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl border ${theme.border} ${theme.cardBg} p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md sm:p-6`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${theme.accentSoftBg} ${theme.accentSoftText}`}
                      >
                        {pkg.tag}
                      </span>
                      <span className="text-xs font-bold opacity-80">
                        {pkg.price}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-2xl font-bold leading-snug">
                      {pkg.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed opacity-80 sm:text-sm">
                      {pkg.description(city)}
                    </p>

                    <ul className={`mt-4 space-y-2 border-t ${theme.border} pt-4`}>
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs leading-snug opacity-90 sm:text-sm"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBookingModal({ service: pkg.title })}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-white shadow-xs transition active:scale-[0.98] sm:text-sm ${theme.accentBg} ${theme.accentHover}`}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{preset.servicesSection.ctaLabel}</span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Niche-Specific Showcase (Lookbook / Clinic Hours / Portfolio) */}
        <ShowcaseSection
          name={name}
          city={city}
          preset={preset}
          onOpenBooking={openBookingModal}
        />

        {/* 6. Client Testimonials & Highlights */}
        <section id="reviews" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${theme.badgeBg}`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Client Stories in {city}
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Why {city} Trusts {name}
                </h2>
              </div>
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>4.9 / 5.0 Average Client Rating</span>
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {preset.testimonials.map((t) => (
                <blockquote
                  key={t.author}
                  className={`flex flex-col justify-between rounded-2xl border ${theme.border} ${theme.cardBg} p-5 shadow-xs sm:p-6`}
                >
                  <div>
                    <Quote className={`h-6 w-6 opacity-35 ${theme.accentText}`} />
                    <p className="mt-3 text-sm leading-relaxed opacity-90">
                      &ldquo;{t.quote(name, city)}&rdquo;
                    </p>
                  </div>
                  <footer className={`mt-5 border-t ${theme.border} pt-3.5`}>
                    <p className="text-sm font-bold">{t.author}</p>
                    <p className="text-xs opacity-70">{t.role(city)}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Bottom Direct Booking Banner */}
        <section className="pb-14 sm:pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div
              className={`relative overflow-hidden rounded-3xl border ${theme.border} ${theme.surfaceBg} p-6 sm:p-10`}
            >
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <p className={`text-xs font-bold uppercase tracking-wider ${theme.accentText}`}>
                    Direct WhatsApp Concierge • {city}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                    Ready to connect with {name} in {city}?
                  </h2>
                  <p className="mt-2 text-sm opacity-80">
                    Click below to test the interactive customer WhatsApp booking
                    experience built specifically for {name}.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className={`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-md transition active:scale-[0.98] sm:w-auto ${theme.accentBg} ${theme.accentHover}`}
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Book Appointment / Enquire on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className={`${theme.footerBg} py-10 sm:py-12`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold ${theme.monogramBg}`}
              >
                {monogram}
              </div>
              <div>
                <p className="font-display text-xl font-bold">{name}</p>
                <p className="flex items-center gap-1 text-xs text-white/70">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {city} • {preset.badge}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Booking Demo</span>
              </button>
              <a
                href={agencyLaunchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-neutral-950 transition hover:bg-emerald-400"
              >
                <span>Launch With Levira Technologies</span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-white/60 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {name}, {city}. All rights reserved.
            </p>
            <p>
              Interactive Concept Preview crafted by{' '}
              <a
                href={agencyLaunchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-300 hover:underline"
              >
                Levira Technologies
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive WhatsApp Customer Booking Preview Modal */}
      <WhatsAppPreviewModal
        isOpen={modalState.isOpen}
        onClose={closeBookingModal}
        name={name}
        city={city}
        phone={phone}
        preset={preset}
        initialService={modalState.service}
        initialSlot={modalState.slot}
      />
    </div>
  );
}

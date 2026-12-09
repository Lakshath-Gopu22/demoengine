import { useState } from 'react';
import { Menu, MessageCircle, X, MapPin } from 'lucide-react';
import { getMonogram } from '../data/presets';

export default function Navbar({ name, city, preset, onOpenBooking }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const monogram = getMonogram(name);
  const { theme } = preset;

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`relative z-40 border-b ${theme.border} ${theme.pageBg}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Dynamic Brand Monogram + Name */}
        <a href="#top" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold tracking-wide shadow-sm ${theme.monogramBg}`}
            aria-hidden="true"
          >
            {monogram}
          </div>
          <div className="min-w-0">
            <span className="block truncate font-display text-lg font-bold leading-tight tracking-tight sm:text-xl">
              {name}
            </span>
            <span className="flex items-center gap-1 truncate text-[11px] opacity-70">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">{city}</span>
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {preset.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium opacity-80 transition hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] ${theme.accentBg} ${theme.accentHover} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${theme.ctaRing}`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>Enquire on WhatsApp</span>
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white shadow-sm ${theme.accentBg}`}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Book</span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${theme.border} ${theme.cardBg}`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      {menuOpen && (
        <div className={`border-t ${theme.border} ${theme.surfaceBg} px-4 py-4 md:hidden`}>
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {preset.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className={`rounded-xl border ${theme.border} ${theme.cardBg} px-4 py-2.5 text-sm font-medium`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking();
              }}
              className={`mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm ${theme.accentBg}`}
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book Appointment / Enquire on WhatsApp</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

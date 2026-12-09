import { Rocket, Sparkles } from 'lucide-react';

export function buildAgencyLaunchUrl(phone, name) {
  const cleanPhone = (phone || '').replace(/\s+/g, '');
  const message = `Hi Levira Technologies! I viewed the sample website preview for ${name} and want to discuss launching it.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export default function AgencyTopBar({ name, phone }) {
  const launchUrl = buildAgencyLaunchUrl(phone, name);

  return (
    <div className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#121316]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 sm:inline-flex">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <p className="truncate text-[11px] leading-tight text-neutral-200 sm:text-xs">
            <span className="font-medium text-white">Concept Preview</span>{' '}
            <span className="text-neutral-400">designed for</span>{' '}
            <span className="font-semibold text-amber-200">{name}</span>{' '}
            <span className="hidden text-neutral-400 md:inline">
              • Powered by Levira Technologies
            </span>
            <span className="text-neutral-400 md:hidden">• Levira Tech</span>
          </p>
        </div>

        <a
          href={launchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-neutral-950 shadow-sm transition hover:bg-emerald-400 active:scale-[0.98] sm:px-4 sm:text-xs"
        >
          <Rocket className="h-3.5 w-3.5" />
          <span>Launch This Site</span>
        </a>
      </div>
    </div>
  );
}

import { MapPin, Compass, Cpu } from 'lucide-react';
import { SITE } from '../../data/site';

export function AboutVisual() {
  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-[0_20px_50px_rgba(10,10,10,0.06)] sm:p-8"
      role="img"
      aria-label="Editorial studio portrait panel for Mudassir and Elkhalida Studios based in Kashmir, India"
    >
      <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

      <div className="relative flex items-center justify-between">
        <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-600">
          Profile · 01
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#2563EB]">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          {SITE.studio}
        </span>
      </div>

      {/* Minimalist architectural monogram frame */}
      <div className="relative my-8 flex aspect-[4/4] w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 p-6 text-white">
        <svg
          viewBox="0 0 300 300"
          className="absolute inset-0 h-full w-full opacity-80"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="150" cy="150" r="112" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <circle cx="150" cy="150" r="78" stroke="rgba(37,99,235,0.55)" strokeWidth="1.25" strokeDasharray="4 6" />
          <line x1="150" y1="20" x2="150" y2="280" stroke="rgba(255,255,255,0.07)" />
          <line x1="20" y1="150" x2="280" y2="150" stroke="rgba(255,255,255,0.07)" />
          <path
            d="M35 230 L105 162 L155 196 L215 128 L265 182"
            stroke="#60A5FA"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
            <span className="font-display text-3xl font-extrabold tracking-tight text-white">
              M.
            </span>
          </div>
          <p className="mt-4 font-display text-xl font-bold tracking-tight">
            {SITE.name}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            Full-Stack Builder
          </p>
        </div>
      </div>

      {/* Grounded studio facts */}
      <div className="relative space-y-3 border-t border-zinc-200/80 pt-5 text-xs text-zinc-600">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-medium text-zinc-800">
            <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            Based in
          </span>
          <span className="font-mono text-zinc-600">{SITE.location}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-medium text-zinc-800">
            <Compass className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            Focus
          </span>
          <span className="font-mono text-zinc-600">Web, Full-Stack &amp; Mobile</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-medium text-zinc-800">
            <Cpu className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            Approach
          </span>
          <span className="font-mono text-zinc-600">Clean Architecture &amp; Craft</span>
        </div>
      </div>
    </div>
  );
}

import type { Project } from '../../data/projects';

interface ProjectPreviewProps {
  project: Project;
  compact?: boolean;
}

export function ProjectPreview({ project, compact = false }: ProjectPreviewProps) {
  const heightClass = compact ? 'aspect-[16/10]' : 'aspect-[16/11]';
  const padClass = compact ? 'p-2.5' : 'p-4 sm:p-5';

  if (project.visualTheme === 'the-sky-ace') {
    return (
      <div
        role="img"
        aria-label={project.altText}
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-black bg-[#38BDF8] ${padClass}`}
      >
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded border-[1.5px] border-black bg-white px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase text-black shadow-[2px_2px_0px_#000]">
              THE SKY ACE
            </span>
            <span className="rounded border-[1.5px] border-black bg-black px-1.5 py-0.5 font-mono text-[7px] font-bold text-white shadow-[2px_2px_0px_#fff]">
              3D WEBGL
            </span>
          </div>

          <div className="relative my-1 flex flex-1 items-center justify-center">
            <svg viewBox="0 0 180 64" className="h-full w-full" fill="none" aria-hidden="true">
              {/* Flight path dashed arc */}
              <path
                d="M14 48 Q86 14 162 24"
                stroke="#000000"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              {/* Stylized Neo-Brutalist biplane silhouette */}
              <g transform="translate(88 30) rotate(-10)">
                <rect x="-26" y="-8" width="52" height="7" rx="2" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
                <rect x="-22" y="3" width="44" height="6" rx="2" fill="#FFE500" stroke="#000" strokeWidth="2" />
                <rect x="-6" y="-12" width="12" height="24" rx="3" fill="#000" />
                <circle cx="0" cy="-14" r="3" fill="#FF3B30" stroke="#000" strokeWidth="1.5" />
              </g>
            </svg>
          </div>

          <div className="flex items-center justify-between font-mono text-[7.5px] font-bold text-black">
            <span>1917 BIPLANE</span>
            <span>THREE.JS · GSAP</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualTheme === 'cyberguard-pro') {
    return (
      <div
        role="img"
        aria-label={project.altText}
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-black bg-[#00FFA3] ${padClass}`}
      >
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded border-[1.5px] border-black bg-white px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase text-black shadow-[2px_2px_0px_#000]">
              CYBERGUARD
            </span>
            <span className="rounded border-[1.5px] border-black bg-black px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#00FFA3] shadow-[2px_2px_0px_#fff]">
              AI SEC
            </span>
          </div>

          <div className="relative my-1 flex flex-1 items-center justify-center gap-3">
            <svg viewBox="0 0 180 64" className="h-full w-full" fill="none" aria-hidden="true">
              {/* Bold Neo-Brutalist shield */}
              <path
                d="M52 10 L76 18 V35 C76 47 64 55 52 58 C40 55 28 47 28 35 V18 L52 10 Z"
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth="2.5"
              />
              <path
                d="M44 34 L50 40 L61 27"
                stroke="#000000"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Status bars */}
              <rect x="92" y="16" width="72" height="12" rx="2" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
              <rect x="96" y="20" width="44" height="4" fill="#000" />
              <rect x="92" y="36" width="72" height="12" rx="2" fill="#000000" stroke="#000" strokeWidth="2" />
              <rect x="96" y="40" width="52" height="4" fill="#00FFA3" />
            </svg>
          </div>

          <div className="flex items-center justify-between font-mono text-[7.5px] font-bold text-black">
            <span>THREAT INTEL</span>
            <span>NEXT.JS · TS</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualTheme === 'boud-afsar') {
    return (
      <div
        role="img"
        aria-label={project.altText}
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-black bg-[#FFE500] ${padClass}`}
      >
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded border-[1.5px] border-black bg-white px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase text-black shadow-[2px_2px_0px_#000]">
              BOUD AFSAR
            </span>
            <span className="rounded border-[1.5px] border-black bg-[#FF3B30] px-1.5 py-0.5 font-mono text-[7px] font-bold text-white shadow-[2px_2px_0px_#000]">
              ARCADE
            </span>
          </div>

          <div className="relative my-1 flex flex-1 items-center justify-center">
            <svg viewBox="0 0 180 64" className="h-full w-full" fill="none" aria-hidden="true">
              <line
                x1="28"
                y1="52"
                x2="132"
                y2="18"
                stroke="#000000"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <circle cx="136" cy="17" r="10" stroke="#000000" strokeWidth="2" fill="#FFFFFF" />
              <circle cx="136" cy="17" r="3" fill="#FF3B30" />
              <rect x="14" y="42" width="26" height="16" rx="3" fill="#000000" />
            </svg>
          </div>

          <div className="flex items-center justify-between font-mono text-[7.5px] font-bold text-black">
            <span>DRAG TO AIM</span>
            <span>HTML5 CANVAS</span>
          </div>
        </div>
      </div>
    );
  }

  // Nocturne — Neo-Brutalist violet/periwinkle music player card
  return (
    <div
      role="img"
      aria-label={project.altText}
      className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-black bg-[#C4B5FD] ${padClass}`}
    >
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="rounded border-[1.5px] border-black bg-white px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase text-black shadow-[2px_2px_0px_#000]">
            NOCTURNE
          </span>
          <span className="rounded border-[1.5px] border-black bg-black px-1.5 py-0.5 font-mono text-[7px] font-bold text-white shadow-[2px_2px_0px_#fff]">
            MUSIC
          </span>
        </div>

        <div className="relative my-1 flex flex-1 items-center justify-center">
          <svg viewBox="0 0 180 64" className="h-full w-full" fill="none" aria-hidden="true">
            {/* Vinyl disc */}
            <circle cx="48" cy="32" r="21" fill="#000000" stroke="#000000" strokeWidth="2" />
            <circle cx="48" cy="32" r="13" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="48" cy="32" r="6" fill="#FFE500" stroke="#000000" strokeWidth="1.5" />
            {/* Bold equalizer bars */}
            <rect x="86" y="28" width="9" height="22" rx="1.5" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
            <rect x="101" y="16" width="9" height="34" rx="1.5" fill="#000000" stroke="#000" strokeWidth="2" />
            <rect x="116" y="22" width="9" height="28" rx="1.5" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
            <rect x="131" y="12" width="9" height="38" rx="1.5" fill="#FFE500" stroke="#000" strokeWidth="2" />
            <rect x="146" y="24" width="9" height="26" rx="1.5" fill="#000000" stroke="#000" strokeWidth="2" />
          </svg>
        </div>

        <div className="flex items-center justify-between font-mono text-[7.5px] font-bold text-black">
          <span>NOW PLAYING</span>
          <span>STREAMING UI</span>
        </div>
      </div>
    </div>
  );
}

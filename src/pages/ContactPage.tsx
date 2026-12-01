import { useState } from 'react';
import { Check, Copy, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { SITE } from '../data/site';
import { ContactGlobe } from '../components/visuals/ContactGlobe';

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback if clipboard is unavailable */
    }
  };

  return (
    <div className="w-full overflow-x-hidden px-6 sm:px-10 lg:h-dvh lg:overflow-hidden lg:px-14 xl:px-20">
      <section className="grid min-h-dvh items-center gap-10 pb-24 pt-10 lg:h-full lg:min-h-0 lg:grid-cols-12 lg:gap-12 lg:pb-16 lg:pt-0">
        {/* Left 3D Model */}
        <div className="flex items-center justify-center lg:col-span-5">
          <ContactGlobe />
        </div>

        {/* Right Minimal Contact Info */}
        <div className="flex flex-col justify-center lg:col-span-7 lg:-translate-y-12 lg:pl-12 xl:pl-16">
          <p className="text-xs text-zinc-400">
            &copy; {currentYear} Mudassir Ahmad. All rights reserved
          </p>

          <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600 sm:text-[16px]">
            For hiring, business inquiries or just a friendly hello email me at :-
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${SITE.email}`}
              className="text-[15px] font-semibold text-slate-800 underline decoration-slate-400 underline-offset-4 transition-colors hover:text-black sm:text-[16px]"
            >
              {SITE.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex cursor-pointer items-center gap-1 rounded-md p-1.5 text-slate-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span className="text-xs font-medium text-emerald-600">Copied</span>
                </>
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Minimal Slate Social Icons */}
          <div className="mt-7 flex items-center gap-5 text-slate-400">
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="transition-colors hover:text-zinc-900"
            >
              <Github className="h-7 w-7" aria-hidden="true" />
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile (@mud4sssir7)"
              className="transition-colors hover:text-zinc-900"
            >
              <Instagram className="h-7 w-7" aria-hidden="true" />
            </a>
            <a
              href={SITE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (mudasir-ahmad7)"
              className="transition-colors hover:text-zinc-900"
            >
              <Linkedin className="h-7 w-7" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Send email"
              className="transition-colors hover:text-zinc-900"
            >
              <Mail className="h-7 w-7" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

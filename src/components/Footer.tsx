import { Link } from 'react-router-dom';
import { Github, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-zinc-200/80 bg-white pb-28 pt-12 sm:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 font-mono text-xs font-bold text-white">
                ES
              </span>
              <span className="font-display text-base font-bold tracking-tight text-zinc-950">
                {SITE.studio}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-600">
              {SITE.footerBio}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>{SITE.location}</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-500">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              {SITE.navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-zinc-700 transition-colors hover:text-[#2563EB]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-500">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-700 transition-colors hover:text-[#2563EB]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>github.com/mudassir131-dev</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 text-zinc-700 transition-colors hover:text-[#2563EB]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-zinc-200/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE.name} &middot; {SITE.studio}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            Crafted with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { SITE } from '../data/site';

export function TopBar() {
  return (
    <header className="w-full bg-transparent">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-xs font-semibold tracking-tight text-zinc-900 transition-opacity hover:opacity-75"
          aria-label="Elkhalida Studios — Go to Home"
        >
          <span className="h-2 w-2 rounded-full bg-[#2563EB] transition-transform duration-200 group-hover:scale-125" />
          <span className="font-display text-[13px] font-bold tracking-tight text-zinc-950">
            {SITE.studio}
          </span>
        </Link>
      </div>
    </header>
  );
}

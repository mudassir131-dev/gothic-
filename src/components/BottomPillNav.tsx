import { NavLink, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE } from '../data/site';

export function BottomPillNav() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const isRouteActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-3 sm:bottom-7">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-zinc-200/70 bg-white/95 px-2.5 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-md sm:gap-1 sm:px-3.5 sm:py-2"
      >
        {SITE.navLinks.map((item) => {
          const active = isRouteActive(item.path);

          return (
            <NavLink
              key={item.path}
              to={item.path}
              aria-current={active ? 'page' : undefined}
              className={`relative flex min-h-[40px] items-center justify-center rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-colors sm:px-4 sm:text-[13px] ${
                active
                  ? 'text-zinc-950 font-semibold'
                  : 'text-zinc-500 hover:text-zinc-950'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="bottom-pill-active"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 420, damping: 34 }
                  }
                  className="absolute inset-0 -z-10 rounded-full bg-zinc-100"
                />
              )}
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

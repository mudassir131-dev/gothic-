import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PageTransitionProps {
  routeKey: string;
  children: React.ReactNode;
}

export function RouteBlackLoader({ routeKey }: { routeKey: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion) return;

    setVisible(true);
    setPercent(1);

    const duration = 560; // smooth, crisp 1% -> 100% count
    const start = performance.now();
    let rafId = 0;
    let hideTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out curve for satisfying acceleration -> snap to 100%
      const eased = 1 - Math.pow(1 - progress, 2.2);
      const nextVal = Math.max(1, Math.min(100, Math.round(1 + eased * 99)));
      setPercent(nextVal);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        hideTimer = window.setTimeout(() => {
          setVisible(false);
        }, 90);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
    };
  }, [routeKey, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`loader-${routeKey}`}
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] bg-black"
        >
          <div className="fixed bottom-9 left-8 sm:bottom-14 sm:left-14">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-400 sm:text-sm">
              loading
            </span>
          </div>

          <div className="fixed bottom-8 right-8 flex items-baseline sm:bottom-12 sm:right-14">
            <span className="font-mono text-5xl font-bold tabular-nums tracking-tight text-white sm:text-7xl">
              {percent}
            </span>
            <span className="ml-0.5 font-mono text-3xl font-normal text-zinc-600 sm:text-5xl">
              %
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PageTransition({ routeKey, children }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key={routeKey}
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

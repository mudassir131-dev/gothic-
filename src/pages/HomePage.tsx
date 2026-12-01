import { SITE } from '../data/site';
import { HeroVisual } from '../components/visuals/HeroVisual';

export function HomePage() {
  return (
    <div className="w-full overflow-x-hidden px-6 sm:px-10 lg:px-14 xl:px-20">
      <section className="grid min-h-dvh items-center gap-10 pb-24 pt-8 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        <div className="lg:col-span-7">
          <h1 className="font-hero text-[54px] font-black leading-[0.94] tracking-[-0.04em] text-black sm:text-[78px] lg:text-[116px] xl:text-[128px]">
            <span className="block">{SITE.name}</span>
            <span className="block">Ahmad</span>
          </h1>

          {/* Signature thin horizontal divider + wide-tracked uppercase role */}
          <div className="mt-7 flex items-center gap-4">
            <span className="h-[1.5px] w-10 shrink-0 bg-zinc-400" aria-hidden="true" />
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-zinc-700 sm:text-xs">
              {SITE.role}
            </p>
          </div>

          {/* Quote */}
          <div className="mt-10 max-w-lg">
            <p className="text-[14px] font-light leading-relaxed text-zinc-500 sm:text-[15px]">
              &ldquo;It is important to view knowledge as sort of a semantic tree -- make sure you
              understand the fundamental principles, ie the trunk and big branches, before you get
              into the leaves/details or there is nothing for them to hang on to.&rdquo;
            </p>
            <p className="mt-2.5 text-xs font-semibold tracking-tight text-zinc-700">
              &#8213; Elon Musk
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </section>
    </div>
  );
}

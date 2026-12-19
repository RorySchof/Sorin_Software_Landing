import { site } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-dark text-paper">
      <div className="relative px-5 pt-8 pb-16 sm:px-8 lg:px-12 lg:pt-12 lg:pb-20">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-[-0.06em] hidden font-display text-[clamp(7rem,18vw,15rem)] leading-none font-extrabold tracking-[-0.08em] text-paper/8 xl:block"
        >
          Sorin
        </p>

        <div className="relative grid gap-12 xl:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] xl:items-end">
          <div>
            <p className="text-[0.78rem] tracking-[0.2em] text-sage uppercase">
              Independent studio · {site.location}
            </p>
            <h1 className="mt-8 max-w-4xl font-display text-[clamp(3.1rem,8.4vw,7.2rem)] leading-[0.86] font-extrabold tracking-[-0.06em]">
              Working software
              <span className="block">for businesses</span>
              <span className="block">and founders.</span>
            </h1>
            <p className="mt-8 max-w-xl font-display text-[clamp(1.35rem,2.5vw,1.9rem)] leading-snug font-medium text-paper">
              Independent by design.
              <span className="block">Selective by choice.</span>
            </p>
          </div>

          <div className="relative hidden min-h-[18rem] xl:block" aria-hidden="true">
            <div className="absolute top-0 right-[12%] h-40 w-40 border border-paper/70" />
            <div className="absolute right-0 bottom-0 h-40 w-40 bg-sage-deep" />
          </div>
        </div>

        <div className="relative mt-12 grid gap-8 border-t border-paper/15 pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <p className="max-w-2xl text-[1.08rem] leading-8 text-paper/80">
            Sorin Software builds its own products and partners with businesses
            and startup founders to turn ideas, workflows, and opportunities
            into software people can use.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <a
              href="#work"
              className="inline-flex w-fit items-center border-b border-paper pb-1 text-paper"
            >
              See selected work
            </a>
            <a
              href="#contact"
              className="inline-flex w-fit items-center text-sage"
            >
              Start a conversation
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { capabilities } from "@/lib/content";

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-paper-2">
      <div className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <p className="text-[0.78rem] tracking-[0.2em] text-sage-deep uppercase">
          Capabilities
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[0.92] font-bold tracking-[-0.05em]">
          Software that has to work after launch.
        </h2>
        <p className="mt-6 max-w-2xl text-[1.08rem] leading-8 text-muted">
          From a new business idea to a better way of working, we create
          software that makes a practical difference. Every project starts with
          understanding what matters and ends with something built to deliver
          it.
        </p>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {capabilities.map((item) => (
            <article
              key={item.title}
              className="grid gap-4 py-7 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-baseline lg:gap-12"
            >
              <h3 className="font-display text-[clamp(1.55rem,2.6vw,2.2rem)] leading-tight font-semibold tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="max-w-xl text-[1.02rem] leading-7 text-muted lg:justify-self-end">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

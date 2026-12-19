import { outcomes } from "@/lib/content";

export function Studio() {
  return (
    <section id="studio" className="border-b border-line">
      <div className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <p className="text-[0.78rem] tracking-[0.2em] text-sage-deep uppercase">
          What we do
        </p>
        <h2 className="mt-4 max-w-4xl font-display text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[0.92] font-bold tracking-[-0.05em]">
          We build our own products, and help others turn an idea or a workflow
          into software that holds up.
        </h2>
        <p className="mt-8 max-w-2xl text-[1.08rem] leading-8 text-muted">
          The studio exists to make useful software: products we run ourselves,
          and partnerships with companies that need a clearer way to operate or
          a working product in the world.
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {outcomes.map((item) => (
            <article key={item.title} className="border-t border-ink pt-5">
              <h3 className="font-display text-[1.55rem] leading-tight font-semibold tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="mt-4 text-[1.02rem] leading-7 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { site } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <p className="text-[0.78rem] tracking-[0.2em] text-sage-deep uppercase">
          Contact
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[0.9] font-bold tracking-[-0.05em]">
          Tell us what you are making.
        </h2>
        <p className="mt-8 max-w-xl text-[1.08rem] leading-8 text-muted">
          Whether it is a new product, an existing application, or a workflow
          that needs better software, write with a short note. We stay close to
          the work from the first conversation through launch.
        </p>
        <p className="mt-10">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry — Sorin Software")}`}
            className="font-display text-[clamp(1.4rem,3.4vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink underline decoration-line underline-offset-8"
          >
            {site.email}
          </a>
        </p>
        <p className="mt-4 text-sm text-quiet">{site.location}</p>
      </div>
    </section>
  );
}

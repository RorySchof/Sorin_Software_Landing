"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/lib/content";

export function Work() {
  const [activeId, setActiveId] = useState<(typeof projects)[number]["id"]>(
    projects[0].id,
  );
  const active = projects.find((project) => project.id === activeId) ?? projects[0];

  function moveSelection(direction: 1 | -1) {
    const index = projects.findIndex((project) => project.id === active.id);
    const next = projects[(index + direction + projects.length) % projects.length];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  }

  return (
    <section id="work" className="bg-dark text-paper">
      <div className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[0.78rem] tracking-[0.2em] text-sage uppercase">
              Selected work
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[0.92] font-bold tracking-[-0.05em]">
              Products from the studio.
            </h2>
          </div>
          <p className="max-w-sm text-[1.02rem] leading-7 text-paper/75">
            ClientTempo leads. The other pieces show the range: launched apps,
            a working consumer product, and applied AI.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)] lg:gap-14">
          <div
            role="tablist"
            aria-label="Selected projects"
            className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                moveSelection(1);
              }
              if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                moveSelection(-1);
              }
            }}
          >
            {projects.map((project) => {
              const selected = project.id === active.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  id={`tab-${project.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${project.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`min-w-[12.5rem] border px-4 py-4 text-left transition-colors lg:min-w-0 ${
                    selected
                      ? "border-paper bg-paper text-ink"
                      : "border-paper/20 text-paper hover:border-paper/50"
                  }`}
                  onClick={() => setActiveId(project.id)}
                >
                  <span className="block text-[0.72rem] tracking-[0.16em] uppercase opacity-70">
                    {project.kind}
                  </span>
                  <span className="mt-2 block font-display text-[1.45rem] leading-none font-semibold tracking-[-0.03em]">
                    {project.name}
                  </span>
                </button>
              );
            })}
          </div>

          <article
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            className="min-w-0"
          >
            <div className="flex min-h-[22rem] items-center justify-center bg-[#121512] px-4 py-6 sm:min-h-[28rem] sm:px-8">
              {active.image.frame === "wide" ? (
                <>
                  <Image
                    src={active.image.src}
                    alt={active.image.alt}
                    width={active.image.width}
                    height={active.image.height}
                    sizes="(max-width: 767px) 100vw, 760px"
                    className="hidden h-auto w-full md:block"
                  />
                  <Image
                    src={active.image.mobileSrc}
                    alt={active.image.alt}
                    width={active.image.mobileWidth}
                    height={active.image.mobileHeight}
                    sizes="100vw"
                    className="mx-auto h-auto max-h-[32rem] w-auto md:hidden"
                  />
                </>
              ) : (
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  width={active.image.width}
                  height={active.image.height}
                  sizes="(max-width: 1023px) 70vw, 320px"
                  className="h-auto max-h-[32rem] w-auto max-w-full"
                />
              )}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <h3 className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-none font-bold tracking-[-0.04em]">
                  {active.name}
                </h3>
                <p className="mt-4 max-w-xl text-[1.05rem] leading-7 text-paper/80">
                  {active.summary}
                </p>
              </div>
              {active.href && active.linkLabel ? (
                <a
                  href={active.href}
                  className="inline-flex w-fit items-center border-b border-paper pb-1 text-paper"
                  rel="noreferrer"
                  target="_blank"
                >
                  {active.linkLabel}
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </a>
              ) : null}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

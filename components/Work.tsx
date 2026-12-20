"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/lib/content";

function formatCount(value: number) {
  return String(value).padStart(2, "0");
}

export function Work() {
  const [activeId, setActiveId] = useState<(typeof projects)[number]["id"]>(
    projects[0].id,
  );
  const activeIndex = Math.max(
    0,
    projects.findIndex((project) => project.id === activeId),
  );
  const active = projects[activeIndex] ?? projects[0];

  function moveSelection(direction: 1 | -1) {
    const next = projects[(activeIndex + direction + projects.length) % projects.length];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  }

  return (
    <section id="work" className="bg-dark text-paper">
      <div className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-[0.78rem] tracking-[0.2em] text-sage uppercase">
              Selected work
            </p>
            <p
              className="text-[0.78rem] tracking-[0.2em] text-paper/55 uppercase"
              aria-live="polite"
            >
              {formatCount(activeIndex + 1)} / {formatCount(projects.length)}
            </p>
          </div>
          <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[0.92] font-bold tracking-[-0.05em]">
            Products from the studio.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Selected projects"
          className="mt-12 flex flex-wrap gap-3"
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
                className={`work-selector min-w-[12.5rem] flex-1 border px-4 py-4 text-left ${
                  selected
                    ? "border-paper bg-paper text-ink"
                    : "border-paper/20 text-paper"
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
          className="work-panel mt-10 flex min-w-0 flex-col"
        >
          <div className="work-copy max-w-xl">
            {projects.map((project) => {
              const selected = project.id === active.id;
              return (
                <div
                  key={project.id}
                  className={`work-copy-item${selected ? " is-active" : ""}`}
                  aria-hidden={!selected}
                  inert={!selected}
                >
                  <h3 className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-none font-bold tracking-[-0.04em]">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-[1.05rem] leading-7 text-paper/80">
                    {project.summary}
                  </p>
                  <div className="work-copy-link">
                    {project.href && project.linkLabel ? (
                      <a
                        href={project.href}
                        className="inline-flex w-fit items-center border-b border-paper pb-1 text-paper"
                        rel="noreferrer"
                        target="_blank"
                        tabIndex={selected ? 0 : -1}
                      >
                        {project.linkLabel}
                        <span aria-hidden="true" className="ml-2">
                          →
                        </span>
                      </a>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          <figure className="work-evidence">
            {projects.map((project) => {
              const selected = project.id === active.id;
              return (
                <div
                  key={project.id}
                  className={`work-evidence-item work-evidence-${project.image.frame}${
                    selected ? " is-active" : ""
                  }`}
                  aria-hidden={!selected}
                >
                  {project.id === "clienttempo" ? (
                    <>
                      <div className="device-macbook hidden md:block">
                        <div className="device-macbook-screen">
                          <Image
                            src={project.image.src}
                            alt={selected ? project.image.alt : ""}
                            width={project.image.width}
                            height={project.image.height}
                            unoptimized
                            loading="eager"
                          />
                        </div>
                      </div>
                      <Image
                        src={project.image.mobileSrc}
                        alt={selected ? project.image.alt : ""}
                        width={project.image.mobileWidth}
                        height={project.image.mobileHeight}
                        unoptimized
                        loading="eager"
                        className="md:hidden"
                      />
                    </>
                  ) : project.id === "sorin-physio" || project.id === "sorin-study" ? (
                    <div
                      className={`device-iphone${
                        project.id === "sorin-study" ? " device-iphone-captured" : ""
                      }`}
                    >
                      <div className="device-iphone-screen">
                        <Image
                          src={project.image.src}
                          alt={selected ? project.image.alt : ""}
                          width={project.image.width}
                          height={project.image.height}
                          unoptimized
                          loading="eager"
                        />
                      </div>
                    </div>
                  ) : project.id === "roof-inspector" ? (
                    <div className="device-browser">
                      <div className="device-browser-bar" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="device-browser-screen">
                        <Image
                          src={project.image.src}
                          alt={selected ? project.image.alt : ""}
                          width={project.image.width}
                          height={project.image.height}
                          unoptimized
                          loading="eager"
                        />
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={project.image.src}
                      alt={selected ? project.image.alt : ""}
                      width={project.image.width}
                      height={project.image.height}
                      unoptimized
                      loading="eager"
                    />
                  )}
                </div>
              );
            })}
          </figure>
        </article>
      </div>
    </section>
  );
}

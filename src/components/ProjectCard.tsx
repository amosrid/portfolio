"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectItem, ProjectScreenshot } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
}

const AUTO_SCROLL_MS = 3800;

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const slides: ProjectScreenshot[] =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : [{ src: project.screenshot, alt: project.screenshotAlt }];

  const hasMultipleSlides = slides.length > 1;
  const currentSlide = slides[activeSlide] ?? slides[0];

  useEffect(() => {
    if (!hasMultipleSlides || isPaused || isModalOpen) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, AUTO_SCROLL_MS);

    return () => window.clearInterval(timer);
  }, [hasMultipleSlides, isPaused, isModalOpen, slides.length]);

  const goToPrev = (event?: React.MouseEvent) => {
    event?.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = (event?: React.MouseEvent) => {
    event?.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const openModal = () => {
    setIsModalOpen(true);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    dialogRef.current?.close();
  };

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-xs transition-colors hover:border-line-strong">
        {/* Framed 16:10 horizontal-scrolling screenshot preview */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-subtle"
        >
          <button
            type="button"
            onClick={openModal}
            aria-label={`Preview ${project.title} screenshots and case study`}
            className="block h-full w-full text-left focus-visible:outline-offset-[-2px] cursor-pointer"
          >
            <div
              className="flex h-full w-full transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {slides.map((slide, idx) => (
                <div key={slide.src} className="relative h-full w-full shrink-0">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={priority && idx === 0}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="project-thumb object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </button>

          {hasMultipleSlides && (
            <>
              <button
                type="button"
                onClick={goToPrev}
                aria-label={`Previous ${project.title} screenshot`}
                className="absolute left-2.5 top-1/2 z-10 -translate-y-1/2 flex size-8 items-center justify-center rounded-full border border-line/90 bg-surface/90 text-sm font-semibold text-ink shadow-xs backdrop-blur-xs opacity-90 transition hover:bg-surface sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label={`Next ${project.title} screenshot`}
                className="absolute right-2.5 top-1/2 z-10 -translate-y-1/2 flex size-8 items-center justify-center rounded-full border border-line/90 bg-surface/90 text-sm font-semibold text-ink shadow-xs backdrop-blur-xs opacity-90 transition hover:bg-surface sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
              >
                ›
              </button>

              <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2">
                <div className="min-w-0 truncate rounded-md border border-line/80 bg-surface/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-xs">
                  {activeSlide + 1}/{slides.length}
                  {currentSlide.caption ? ` · ${currentSlide.caption}` : ""}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    className="pointer-events-auto hidden items-center gap-1.5 rounded-full border border-line/80 bg-surface/90 px-2 py-1.5 backdrop-blur-xs sm:flex"
                    role="tablist"
                    aria-label={`${project.title} screenshot slides`}
                  >
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeSlide}
                        aria-label={`Show slide ${idx + 1}${slide.caption ? `: ${slide.caption}` : ""}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          setActiveSlide(idx);
                        }}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === activeSlide
                            ? "w-4 bg-accent-solid"
                            : "w-1.5 bg-ink-muted/40 hover:bg-ink-muted"
                        }`}
                      />
                    ))}
                  </div>

                  <span className="rounded-md border border-line/80 bg-surface/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-xs">
                    View details
                  </span>
                </div>
              </div>
            </>
          )}

          {!hasMultipleSlides && (
            <span className="pointer-events-none absolute right-3 bottom-3 z-10 rounded-md border border-line/80 bg-surface/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-xs">
              View details
            </span>
          )}
        </div>

        {/* Card content */}
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-md px-2.5 py-1 font-mono text-xs font-medium ${
                project.pinned
                  ? "bg-accent-soft text-accent"
                  : "bg-subtle text-ink-secondary"
              }`}
            >
              {project.badge}
            </span>
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-soft px-2.5 py-1 font-mono text-xs font-medium text-emerald">
                <span
                  className="inline-block size-1.5 rounded-full bg-current"
                  aria-hidden="true"
                />
                Live
              </span>
            )}
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold tracking-tight text-ink">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-ink-muted">
              {project.subtitle}
            </p>
          </div>

          <p className="prose-pretty text-sm leading-relaxed text-ink-secondary">
            {project.summary}
          </p>

          <ul
            className="mt-auto flex flex-wrap content-start items-start gap-1.5 pt-2"
            aria-label={`${project.title} tech stack`}
          >
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs leading-none text-ink-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-line pt-4 text-sm font-medium">
            {project.liveUrl ? (
              <>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-accent-solid px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Live demo ↗
                </a>
                <button
                  type="button"
                  onClick={openModal}
                  className="rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle cursor-pointer"
                >
                  Case study
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={openModal}
                className="rounded-lg bg-accent-solid px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
              >
                Case study
              </button>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="ms-auto font-mono text-xs font-medium text-ink-muted transition-colors hover:text-ink"
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Native top-layer modal via <dialog> */}
      <dialog
        ref={dialogRef}
        aria-labelledby={`${project.id}-dialog-title`}
        onClose={() => setIsModalOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeModal();
          }
        }}
        className="case-dialog m-auto w-[min(92dvw,44rem)] max-h-[88dvh] overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-ink shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <p className="font-mono text-xs font-medium text-accent">
              {project.badge}
            </p>
            <h4
              id={`${project.id}-dialog-title`}
              className="mt-1 font-serif text-2xl font-semibold text-ink"
            >
              {project.title}
            </h4>
            <p className="text-sm text-ink-muted">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close case study"
            className="rounded-lg border border-line px-3 py-1.5 font-mono text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
          >
            Esc
          </button>
        </div>

        <div className="space-y-5 px-6 py-5">
          <div className="space-y-2.5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-subtle">
              <div
                className="flex h-full w-full transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{ transform: `translateX(-${activeSlide * 100}%)` }}
              >
                {slides.map((slide) => (
                  <div
                    key={slide.src}
                    className="relative h-full w-full shrink-0"
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 768px) 92vw, 42rem"
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>

              {hasMultipleSlides && (
                <>
                  <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 z-10 -translate-y-1/2 flex size-9 items-center justify-center rounded-full border border-line bg-surface/95 text-base font-semibold text-ink shadow-sm backdrop-blur-xs hover:bg-surface cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 z-10 -translate-y-1/2 flex size-9 items-center justify-center rounded-full border border-line bg-surface/95 text-base font-semibold text-ink shadow-sm backdrop-blur-xs hover:bg-surface cursor-pointer"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {hasMultipleSlides && (
              <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                <p className="font-mono text-xs text-ink-muted">
                  {activeSlide + 1} / {slides.length}
                  {currentSlide.caption ? ` · ${currentSlide.caption}` : ""}
                </p>
                <div className="flex items-center gap-1.5">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Select screenshot ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide
                          ? "w-5 bg-accent-solid"
                          : "w-2 bg-line-strong hover:bg-ink-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <p className="prose-pretty text-sm leading-relaxed text-ink-secondary">
            {project.summary}
          </p>

          <div>
            <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Key Implementation Details
            </h5>
            <ul className="mt-2.5 space-y-2 text-sm text-ink-secondary">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-1 text-accent" aria-hidden="true">
                    •
                  </span>
                  <span className="prose-pretty">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-canvas p-4">
            <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Architecture Note
            </h5>
            <p className="prose-pretty mt-1.5 text-sm text-ink-secondary">
              {project.architectureNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-accent-solid px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Open Live Demo ↗
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                View Repository ↗
              </a>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-xs transition-colors hover:border-line-strong">
        {/* Framed 16:10 screenshot preview */}
        <button
          type="button"
          onClick={openModal}
          aria-label={`Preview ${project.title} screenshot and case study`}
          className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-subtle text-left"
        >
          <Image
            src={project.screenshot}
            alt={project.screenshotAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="project-thumb object-cover object-top"
          />
          <span className="pointer-events-none absolute right-3 bottom-3 rounded-md border border-line/80 bg-surface/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-xs">
            View details
          </span>
        </button>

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
                  className="rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
                >
                  Case study
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={openModal}
                className="rounded-lg bg-accent-solid px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                Case study
              </button>
            )}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="ms-auto font-mono text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </article>

      {/* Native top-layer modal via <dialog> */}
      <dialog
        ref={dialogRef}
        aria-labelledby={`${project.id}-dialog-title`}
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
            className="rounded-lg border border-line px-3 py-1.5 font-mono text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          >
            Esc
          </button>
        </div>

        <div className="space-y-5 px-6 py-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-subtle">
            <Image
              src={project.screenshot}
              alt={project.screenshotAlt}
              fill
              sizes="(max-width: 768px) 92vw, 42rem"
              className="object-cover object-top"
            />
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
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
            >
              View Repository ↗
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}

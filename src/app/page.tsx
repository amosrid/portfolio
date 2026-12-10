import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import {
  ENGINEERING_PILLARS,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        {/* Hero */}
        <section aria-labelledby="hero-heading" className="pb-14 sm:pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink-secondary">
            <span
              className="inline-block size-2 rounded-full bg-emerald"
              aria-hidden="true"
            />
            <span>{PROFILE.role} · Open to opportunities</span>
          </div>

          <h1
            id="hero-heading"
            className="hero-title mt-5 font-serif font-semibold tracking-tight text-ink"
          >
            {PROFILE.headline}
          </h1>

          <p className="prose-pretty mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-accent-solid px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Explore Projects
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
            >
              GitHub (@{PROFILE.handle}) ↗
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
            >
              LinkedIn ↗
            </a>
          </div>
        </section>

        {/* Featured Projects */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="scroll-mt-24 border-t border-line py-14 sm:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Selected Work
              </p>
              <h2
                id="projects-heading"
                className="section-title mt-1.5 font-serif font-semibold tracking-tight text-ink"
              >
                Pinned Projects &amp; Builds
              </h2>
            </div>
            <a
              href={`${PROFILE.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              All GitHub repositories ↗
            </a>
          </div>

          <div className="projects-grid mt-8">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Engineering Approach */}
        <section
          id="approach"
          aria-labelledby="approach-heading"
          className="scroll-mt-24 border-t border-line py-14 sm:py-16"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            How I Work
          </p>
          <h2
            id="approach-heading"
            className="section-title mt-1.5 font-serif font-semibold tracking-tight text-ink"
          >
            Engineering Principles
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {ENGINEERING_PILLARS.map((pillar, index) => (
              <article
                key={pillar.title}
                className="rounded-xl border border-line bg-surface p-6"
              >
                <p className="font-mono text-xs font-semibold text-ink-muted">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="prose-pretty mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section
          id="stack"
          aria-labelledby="stack-heading"
          className="scroll-mt-24 border-t border-line py-14 sm:py-16"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Capabilities
          </p>
          <h2
            id="stack-heading"
            className="section-title mt-1.5 font-serif font-semibold tracking-tight text-ink"
          >
            Core Technologies
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {STACK_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-line bg-surface p-6"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {group.label}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs font-medium text-ink-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-24 border-t border-line pt-14 sm:pt-16"
        >
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="section-title mt-1.5 font-serif font-semibold tracking-tight text-ink"
            >
              Let&apos;s build something useful.
            </h2>
            <p className="prose-pretty mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Available for web development collaborations, full-stack TypeScript/Next.js or Laravel builds, and software engineering roles.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="rounded-lg bg-accent-solid px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-canvas py-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 text-xs text-ink-muted sm:px-8">
          <p>
            © 2026 {PROFILE.name} (@{PROFILE.handle})
          </p>
          <a
            href={PROFILE.portfolioRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono transition-colors hover:text-ink"
          >
            Built with Next.js &amp; TypeScript · Source ↗
          </a>
        </div>
      </footer>
    </>
  );
}

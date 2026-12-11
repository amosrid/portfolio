import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { EXPERIENCES, PROFILE, PROJECTS } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        {/* Hero */}
        <section aria-labelledby="hero-heading" className="pb-12 sm:pb-16">
          <h1
            id="hero-heading"
            className="hero-title font-serif font-semibold tracking-tight text-ink"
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

          <dl className="mt-10 grid grid-cols-2 gap-4 border-y border-line py-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs text-ink-muted">Featured Work</dt>
              <dd className="mt-1 font-serif text-lg font-semibold text-ink">
                {PROJECTS.length} Projects
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-ink-muted">Live Web Apps</dt>
              <dd className="mt-1 font-serif text-lg font-semibold text-ink">
                {PROJECTS.filter((p) => Boolean(p.liveUrl)).length} Deployed
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono text-xs text-ink-muted">Categories</dt>
              <dd className="mt-1 font-serif text-lg font-semibold text-ink">
                Personal · Thesis · Internship
              </dd>
            </div>
          </dl>
        </section>

        {/* Featured Projects */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="scroll-mt-24 py-10 sm:py-14"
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
                Projects &amp; Case Studies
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

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                priority={index < 2}
              />
            ))}
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="scroll-mt-24 border-t border-line py-14 sm:py-16"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Background
          </p>
          <h2
            id="experience-heading"
            className="section-title mt-1.5 font-serif font-semibold tracking-tight text-ink"
          >
            Experience
          </h2>

          <div className="mt-8 space-y-5">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="grid gap-6 rounded-2xl border border-line bg-surface p-6 sm:p-8 md:grid-cols-[15rem_1fr]"
              >
                <div className="space-y-1.5 md:border-r md:border-line md:pr-6">
                  <p className="font-mono text-xs font-semibold text-accent">
                    {exp.period}
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {exp.company}
                  </p>
                  <p className="font-mono text-xs text-ink-muted">
                    {exp.type} · {exp.location}
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    {exp.role}
                  </h3>
                  <p className="prose-pretty mt-2 text-sm leading-relaxed text-ink-secondary">
                    {exp.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-ink-secondary">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-1 text-accent" aria-hidden="true">
                          •
                        </span>
                        <span className="prose-pretty">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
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
              Feel free to reach out for collaborations, feedback on my projects, or web development opportunities.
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

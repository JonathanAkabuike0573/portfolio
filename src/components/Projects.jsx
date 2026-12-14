import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="bg-bg">
      <div className="mx-auto max-w-[1000px] px-6 py-28">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="My Projects"
          description="Projects that trace my path from coursework to production systems."
        />
        <div className="mt-12 space-y-6">
          {projects.map((project, index) => (
            <FadeIn key={project.title} delay={index * 100}>
              <article className="rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/50 sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-32 w-full rounded-xl object-cover sm:h-28 sm:w-40 sm:shrink-0"
                    />
                  )}
                  <div className="flex-1">
                    <span className="font-mono text-sm font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-xl font-semibold text-ink">
                        {project.title}
                      </h3>
                      <span className="text-sm text-gray">{project.date}</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-accent/30 bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 space-y-3">
                      {project.description.map((paragraph, i) => (
                        <p key={i} className="leading-relaxed text-gray">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                      {project.githubPrivate ? (
                        <span className="inline-flex items-center text-sm text-gray">
                          Private repository
                        </span>
                      ) : (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-transform duration-200 hover:translate-x-0.5"
                        >
                          View on GitHub →
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-transform duration-200 hover:translate-x-0.5"
                        >
                          View Website →
                        </a>
                      )}
                      {project.linkedin && (
                        <a
                          href={project.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-transform duration-200 hover:translate-x-0.5"
                        >
                          View LinkedIn Post →
                        </a>
                      )}
                      {project.video && (
                        <a
                          href={project.video}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-transform duration-200 hover:translate-x-0.5"
                        >
                          Watch Demo →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

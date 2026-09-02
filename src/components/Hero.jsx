import { contact } from "../data/projects";
import CodePanel from "./CodePanel";

export default function Hero() {
  return (
    <section id="top" className="bg-bg">
      <div className="mx-auto max-w-[800px] px-6 py-28 text-center sm:py-32">
        <p className="text-5xl font-bold tracking-tight text-ink sm:text-6xl">
          Jonathan Oluchi Akabuike
        </p>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Building full-stack and distributed systems.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-gray">
          Toronto-based new grad shipping production apps across React, Firebase,
          Python, and Android, from cloud pipelines to full-stack platforms.
        </p>
        <p className="mt-10 text-sm font-semibold tracking-widest text-accent">
          COMPUTER ENGINEERING TECHNOLOGY GRAD
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-accent-strong px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20"
          >
            View Projects
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            GitHub
          </a>
          <a
            href="/resume.pdf"
            download
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Resume
          </a>
        </div>
        <CodePanel />
      </div>
    </section>
  );
}

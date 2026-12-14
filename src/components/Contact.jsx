import SectionHeading from "./SectionHeading";
import { contact, resume } from "../data/projects";

export default function Contact() {
  return (
    <section id="contact" className="bg-bg">
      <div className="mx-auto max-w-[700px] px-6 py-28 text-center">
        <SectionHeading eyebrow="CONTACT" />
        <h2 className="mt-6 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Let's build something.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-gray">
          Open to new roles, happy to talk about any of the projects above.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={resume.href}
            download={resume.filename}
            className="rounded-lg bg-accent-strong px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20"
          >
            Download Resume
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Email Me
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </div>
      <footer className="border-t border-border py-8 text-center text-sm text-gray">
        © 2026 Jonathan Oluchi Akabuike · Toronto, ON
      </footer>
    </section>
  );
}

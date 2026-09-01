import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data/projects";

export default function Skills() {
  return (
    <section id="skills" className="bg-bg-alt">
      <div className="mx-auto max-w-[900px] px-6 py-28">
        <SectionHeading eyebrow="SKILLS" title="What I Work With" />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/50"
            >
              <p className="text-sm font-semibold text-ink">{group.label}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border px-3 py-1.5 text-sm text-gray transition-colors duration-200 hover:border-accent/50 hover:text-accent"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

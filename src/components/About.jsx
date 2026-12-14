import CountUp from "./CountUp";
import SectionHeading from "./SectionHeading";
import { stats } from "../data/projects";

export default function About() {
  return (
    <section id="about" className="bg-bg-alt">
      <div className="mx-auto max-w-[900px] px-6 py-28">
        <SectionHeading eyebrow="ABOUT" />
        <p className="mt-6 max-w-[700px] text-lg leading-relaxed text-ink">
          I'm a Computer Engineering Technology graduate from Humber College
          (April 2026), based in Toronto. I'm leaning increasingly into
          embedded systems and firmware: FreeRTOS tasks on an RP2040,
          state-machine firmware with safety interlocks on an ATmega328P, and
          sensor and motor integration over I2C, ADC, and PWM. I like building
          things that ship rather than stopping at prototypes, from a
          distributed sensor pipeline streaming live data through Google
          Cloud, to a production e-commerce platform with real customers. That
          mix lets me work across firmware, mobile clients, backend services,
          and cloud data layers, with a foundation in data structures,
          algorithms, and object-oriented design.
        </p>
        <div className="mt-16 flex flex-wrap gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface px-10 py-8 text-center transition-colors duration-200 hover:border-accent/50"
            >
              <div className="text-4xl font-bold text-accent">
                <CountUp value={stat.value} />
                {stat.suffix}
              </div>
              <p className="mt-2 text-sm text-gray">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

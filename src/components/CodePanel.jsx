const fields = [
  { key: "name", value: '"Jonathan Oluchi Akabuike"', type: "string" },
  { key: "program", value: '"Computer Engineering Technology"', type: "string" },
  { key: "school", value: '"Humber College"', type: "string" },
  { key: "gradYear", value: "2026", type: "number" },
  { key: "focus", value: '"full-stack & distributed systems"', type: "string" },
  { key: "status", value: '"open to new grad roles"', type: "string" },
];

export default function CodePanel() {
  return (
    <div className="mx-auto mt-14 max-w-[560px] overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="ml-2 text-xs text-gray">profile.js</span>
      </div>
      <div className="px-5 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        <div>
          <span className="text-accent">const</span>{" "}
          <span className="text-ink">engineer</span>{" "}
          <span className="text-gray">= {"{"}</span>
        </div>
        {fields.map((field) => (
          <div key={field.key} className="pl-5">
            <span className="text-gray">{field.key}</span>
            <span className="text-gray">: </span>
            <span
              className={
                field.type === "number"
                  ? "text-[var(--color-code-number)]"
                  : "text-[var(--color-code-string)]"
              }
            >
              {field.value}
            </span>
            <span className="text-gray">,</span>
          </div>
        ))}
        <div className="text-gray">{"}"};</div>
      </div>
    </div>
  );
}

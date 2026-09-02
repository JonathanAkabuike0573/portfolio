import { useActiveSection } from "../hooks/useActiveSection";
import ThemeToggle from "./ThemeToggle";

const links = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const activeId = useActiveSection(links.map((l) => l.id));

  return (
    <header className="sticky top-0 z-50 min-h-[64px] sm:min-h-[88px] bg-bg/85 backdrop-blur-md border-b border-border">
      <nav className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-0">
        <a
          href="#top"
          className="whitespace-nowrap font-semibold text-ink tracking-tight text-sm sm:text-base"
        >
          Jonathan Akabuike
        </a>
        <div className="flex items-center gap-3 sm:gap-6">
          <ul className="flex items-center gap-3 sm:gap-8">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`text-xs sm:text-sm font-medium transition-colors duration-200 ${
                    activeId === link.id
                      ? "text-accent"
                      : "text-gray hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

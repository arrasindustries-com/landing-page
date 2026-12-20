import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { projects } from "@/lib/projects";
import { publications } from "@/lib/publications";

/**
 * The two research figures (publications, open-source projects), each
 * linking to its portfolio tab. Totals come from the data files.
 */
export function ResearchCounters({ className }: { className?: string }) {
  const { language } = useLanguage();
  const isIt = language === "it";
  const counters = [
    {
      value: publications.length,
      label: isIt ? "pubblicazioni scientifiche" : "scientific publications",
      to: "/portfolio?tab=publications",
      cell: "py-6 pr-4",
    },
    {
      value: projects.length,
      label: isIt ? "progetti open source" : "open-source projects",
      to: "/portfolio",
      cell: "border-l border-[var(--border)] py-6 pl-6",
    },
  ];

  return (
    <dl className={`grid grid-cols-2 border-t border-[var(--border)] ${className ?? ""}`}>
      {counters.map((counter) => (
        // Label first in the DOM so it is read once with its value, value
        // shown on top through flex-col-reverse.
        <div key={counter.to} className={`relative flex flex-col-reverse ${counter.cell}`}>
          <dt className="mt-1 text-sm text-[var(--text-muted)]">
            <Link
              to={counter.to}
              className="transition-colors after:absolute after:inset-0 after:content-[''] hover:text-[var(--text)]"
            >
              {counter.label}
            </Link>
          </dt>
          <dd className="num font-display text-4xl font-semibold tracking-[var(--tk-display)]">
            {counter.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

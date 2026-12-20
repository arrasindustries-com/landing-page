import type { ReactNode } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Link to another site, opened in a new tab. Screen readers are told so
 * after the link text.
 */
export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> ({t.common.newTab})</span>
    </a>
  );
}

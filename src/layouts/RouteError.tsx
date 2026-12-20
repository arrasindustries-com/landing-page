import { Button } from "@/components/Button/Button";
import { useLanguage } from "@/contexts/LanguageContext";

/** Message shown inside <main> when a page cannot be loaded. */
export function RouteError({
  onRetry,
}: {
  /** Tries to load the page again. */
  onRetry: () => void;
}) {
  const { t } = useLanguage();
  return (
    <section
      role="alert"
      className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-start justify-center px-4 py-24 md:px-6"
    >
      <h1 className="max-w-[20ch]">{t.common.loadError}</h1>
      <Button size="lg" className="mt-9" onClick={onRetry}>
        {t.common.reload}
      </Button>
    </section>
  );
}

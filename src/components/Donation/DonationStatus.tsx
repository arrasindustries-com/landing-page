import { cn } from "@/lib/utils";

/** Message shown under the donation forms after an attempt. */
export interface DonationStatus {
  /** "error" when the donation did not start, "info" otherwise. */
  tone: "info" | "error";
  text: string;
}

/**
 * Live region shared by both donation methods. It stays in the page when
 * empty, so screen readers announce a message as soon as it appears
 * (WCAG 4.1.3).
 */
export function DonationStatusLine({ status }: { status: DonationStatus | null }) {
  return (
    <div role="status" aria-live="polite">
      {status ? (
        <p
          className={cn(
            "ui mt-5 border-l-2 bg-[var(--surface)] px-4 py-3 text-[var(--text)]",
            status.tone === "error" ? "border-[var(--danger)]" : "border-[var(--accent-bright)]",
          )}
        >
          {status.text}
        </p>
      ) : null}
    </div>
  );
}

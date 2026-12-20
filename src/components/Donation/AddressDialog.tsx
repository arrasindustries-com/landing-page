import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import type { DonationWallet } from "@/config/site";

/**
 * Modal list of the receiving addresses, built on the native dialog: the
 * browser keeps focus inside, closes on Escape and gives focus back to the
 * button that opened it. Page scroll is locked while it is open.
 */
export function AddressDialog({
  open,
  onClose,
  title,
  description,
  closeLabel,
  wallets,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  /** Accessible name of the close button. */
  closeLabel: string;
  wallets: DonationWallet[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      // The close event is queued: ignore one left over from a dialog that
      // has been shown again in the meantime.
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      // A click on the dialog element itself can only land on the backdrop,
      // because the content below fills the box.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain border border-[var(--border-strong)] bg-[var(--page-bg)] p-0 text-[var(--text)] backdrop:bg-[var(--scrim)]"
    >
      <div className="relative p-6 md:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center border border-[var(--border)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--text-muted)] hover:text-[var(--text)]"
        >
          <X aria-hidden className="h-4 w-4" />
        </button>

        <h2 id={titleId} className="pr-14 text-[1.5rem] [font-stretch:100%] md:text-[1.75rem]">
          {title}
        </h2>
        <p className="body-sm mt-3 max-w-xl text-[var(--text-muted)]">{description}</p>

        <dl className="mt-6 border-t border-[var(--border-strong)]">
          {wallets.map((wallet) => (
            <div
              key={`${wallet.label}-${wallet.address}`}
              className="grid gap-x-6 gap-y-1 border-b border-[var(--border)] py-4 sm:grid-cols-[7rem_minmax(0,1fr)]"
            >
              <dt className="label text-[var(--text-muted)] sm:pt-0.5">{wallet.label}</dt>
              <dd className="break-all font-mono text-sm leading-6 text-[var(--text)]">
                {wallet.address}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </dialog>
  );
}

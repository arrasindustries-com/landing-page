import { cn } from "@/lib/utils";

/**
 * One of the two donation methods, as a toggle button with the service logo.
 * The logo is decorative: the name next to it is the label.
 */
export function MethodTile({
  name,
  note,
  logo,
  selected,
  disabled = false,
  onSelect,
}: {
  name: string;
  /** Short qualifier under the name, for example the currency. */
  note: string;
  /** Path of a square 64px logo under public/. */
  logo: string;
  selected: boolean;
  /** Set while a wallet request is open, so the method cannot change under it. */
  disabled?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onSelect}
      className={cn(
        "flex min-h-16 items-center gap-4 border px-4 py-3 text-left transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60",
        selected
          ? "border-[var(--accent-bright)] bg-[var(--accent-soft)]"
          : "border-[var(--border)] hover:border-[var(--text-muted)]",
      )}
    >
      {/* Brand logos are drawn for a white ground, so the chip stays white in the dark theme. */}
      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border)] bg-white">
        <img src={logo} alt="" width={64} height={64} className="h-7 w-7 object-contain" />
      </span>
      <span className="min-w-0">
        <span className="ui block text-base text-[var(--text)]">{name}</span>
        <span className="label mt-0.5 block text-[var(--text-muted)]">{note}</span>
      </span>
    </button>
  );
}

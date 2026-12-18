export function InputLike({
  label,
  placeholder,
  value,
  onChange,
  tall,
  name,
  autoComplete,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  tall?: boolean;
  /** Form field name; also helps browsers and password managers. */
  name?: string;
  /** HTML autocomplete token (WCAG 1.3.5), e.g. "name" or "organization". */
  autoComplete?: string;
}) {
  const fieldClass =
    "w-full border border-[var(--input-border)] bg-[var(--page-bg)] px-4 text-[15px] text-[var(--text)] outline-none transition-colors duration-300 placeholder:text-[var(--text-soft)] hover:border-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--surface-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]";

  return (
    <label className="block">
      <div className="mb-2 text-[13px] font-medium text-[var(--text-muted)]">
        {label}
      </div>

      {tall ? (
        <textarea
          name={name}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`h-32 resize-none py-3 leading-6 ${fieldClass}`}
        />
      ) : (
        <input
          type="text"
          name={name}
          autoComplete={autoComplete}
          enterKeyHint="next"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`h-12 py-3 ${fieldClass}`}
        />
      )}
    </label>
  );
}

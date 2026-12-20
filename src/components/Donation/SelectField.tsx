import { useId } from "react";

/** One entry of a SelectField. */
export interface SelectOption {
  value: string;
  label: string;
}

/** Labelled select in the same style as the text fields (16px text). */
export function SelectField({
  label,
  name,
  value,
  options,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  options: SelectOption[];
  onChange: (next: string) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="label mb-2 block text-[var(--text-muted)]">
        {label}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="support-select h-12 w-full rounded-none border border-[var(--input-border)] bg-[var(--page-bg)] px-4 font-sans text-base text-[var(--text)] outline-none transition-colors duration-150 hover:border-[var(--text-muted)] focus:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

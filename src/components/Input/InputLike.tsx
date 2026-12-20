import { useId } from "react";
import { cn } from "@/lib/utils";

/** Props of a labelled text field or textarea with an inline error. */
export interface InputLikeProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  /** Renders a textarea instead of a single-line input. */
  tall?: boolean;
  /** Form field name; also the key used to focus the field after validation. */
  name: string;
  /** HTML autocomplete token (WCAG 1.3.5), e.g. "name" or "organization". */
  autoComplete?: string;
  type?: "text" | "email" | "tel";
  inputMode?: "text" | "email" | "tel" | "decimal";
  required?: boolean;
  /** Word shown next to the label of a required field. */
  requiredLabel?: string;
  maxLength?: number;
  /** Validation message; when set the field is marked invalid. */
  error?: string;
}

/* 16px text: smaller fields make iOS Safari zoom the page on focus. */
const FIELD_CLASS =
  "w-full border bg-[var(--page-bg)] px-4 font-sans text-base text-[var(--text)] outline-none transition-colors duration-150 placeholder:text-[var(--text-soft)] hover:border-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--surface-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]";

/** Labelled form field in the site style, with required marker and error text. */
export function InputLike({
  label,
  placeholder,
  value,
  onChange,
  tall,
  name,
  autoComplete,
  type = "text",
  inputMode,
  required,
  requiredLabel,
  maxLength,
  error,
}: InputLikeProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    autoComplete,
    placeholder,
    value,
    maxLength,
    "aria-required": required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };
  const borderClass = error ? "border-[var(--danger)]" : "border-[var(--input-border)]";

  return (
    <div>
      <label htmlFor={id} className="label mb-2 block text-[var(--text-muted)]">
        {label}
        {required && requiredLabel ? (
          <span className="text-[var(--text-soft)]"> ({requiredLabel})</span>
        ) : null}
      </label>

      {tall ? (
        <textarea
          {...shared}
          onChange={(event) => onChange(event.target.value)}
          className={cn("block h-36 resize-none py-3 leading-6", FIELD_CLASS, borderClass)}
        />
      ) : (
        <input
          {...shared}
          type={type}
          inputMode={inputMode}
          onChange={(event) => onChange(event.target.value)}
          className={cn("h-12 py-3", FIELD_CLASS, borderClass)}
        />
      )}

      {error ? (
        <p id={errorId} className="label mt-2 text-[var(--danger)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

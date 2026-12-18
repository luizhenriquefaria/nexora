
import type { SelectHTMLAttributes, ReactNode } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

export default function Select({
  label,
  hint,
  error,
  id,
  className = "",
  children,
  ...props
}: SelectProps) {
  const selectId = id ?? props.name;

  return (
    <div className="nx-field">
      {label && (
        <label className="nx-field-label" htmlFor={selectId}>
          {label}
        </label>
      )}

      <select
        {...props}
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error || hint ? `${selectId}-description` : undefined
        }
        className={`nx-select ${error ? "nx-select--error" : ""} ${className}`}
      >
        {children}
      </select>

      {(error || hint) && (
        <span
          id={`${selectId}-description`}
          className={`nx-field-message ${error ? "is-error" : ""}`}
        >
          {error || hint}
        </span>
      )}
    </div>
  );
}

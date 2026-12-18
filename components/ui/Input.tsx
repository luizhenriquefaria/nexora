
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export default function Input({
  label,
  hint,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  const inputId = id ?? props.name;

  return (
    <div className="nx-field">
      {label && (
        <label className="nx-field-label" htmlFor={inputId}>
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error || hint ? `${inputId}-description` : undefined
        }
        className={`nx-input ${error ? "nx-input--error" : ""} ${className}`}
      />

      {(error || hint) && (
        <span
          id={`${inputId}-description`}
          className={`nx-field-message ${error ? "is-error" : ""}`}
        >
          {error || hint}
        </span>
      )}
    </div>
  );
}

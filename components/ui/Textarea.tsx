
import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export default function Textarea({
  label,
  hint,
  error,
  id,
  className = "",
  ...props
}: TextareaProps) {
  const textareaId = id ?? props.name;

  return (
    <div className="nx-field">
      {label && (
        <label className="nx-field-label" htmlFor={textareaId}>
          {label}
        </label>
      )}

      <textarea
        {...props}
        id={textareaId}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error || hint ? `${textareaId}-description` : undefined
        }
        className={`nx-textarea ${error ? "nx-textarea--error" : ""} ${className}`}
      />

      {(error || hint) && (
        <span
          id={`${textareaId}-description`}
          className={`nx-field-message ${error ? "is-error" : ""}`}
        >
          {error || hint}
        </span>
      )}
    </div>
  );
}

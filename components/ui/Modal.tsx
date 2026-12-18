
"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  description?: string;
  children: ReactNode;
  size?: "default" | "large";
};

export default function Modal({
  open,
  onClose,
  title,
  eyebrow,
  description,
  children,
  size = "default",
}: ModalProps) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="nx-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`nx-modal nx-modal--${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="nx-modal-title"
        aria-describedby={description ? "nx-modal-description" : undefined}
      >
        <header className="nx-modal-header">
          <div>
            {eyebrow && <span className="nx-modal-eyebrow">{eyebrow}</span>}
            <h2 id="nx-modal-title">{title}</h2>
            {description && (
              <p id="nx-modal-description">{description}</p>
            )}
          </div>

          <button
            type="button"
            className="nx-modal-close"
            onClick={onClose}
            aria-label="Fechar modal"
          >
            ×
          </button>
        </header>

        {children}
      </section>
    </div>
  );
}

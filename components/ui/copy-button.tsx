"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyButton({
  value,
  label = "Copy",
  className = "",
  variant = "text",
}: {
  value: string;
  label?: string;
  className?: string;
  variant?: "text" | "icon";
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
      window.setTimeout(() => setState("idle"), 1600);
    } catch {
      setState("failed");
    }
  }

  const statusLabel = state === "copied" ? "Copied" : state === "failed" ? "Failed" : label;

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={onCopy}
        className={`rd-copy-icon ${className}`.trim()}
        aria-label={`${statusLabel}: ${value}`}
        title={statusLabel}
      >
        {state === "copied" ? (
          <Check className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden />
        )}
        <span className="sr-only" aria-live="polite">
          {statusLabel}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className={`rd-copy-btn ${className}`.trim()}
      aria-label={`${label}: ${value}`}
    >
      <span aria-live="polite">{statusLabel}</span>
    </button>
  );
}

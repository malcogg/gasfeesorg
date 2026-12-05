"use client";

import { useEffect, useRef, useState } from "react";

type Flash = "up" | "down" | null;

export function AnimatedValue({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const prev = useRef(value);
  const [flash, setFlash] = useState<Flash>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (value === prev.current) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const numericPrev = Number.parseFloat(prev.current.replace(/[^0-9.-]/g, ""));
    const numericNext = Number.parseFloat(value.replace(/[^0-9.-]/g, ""));
    const direction: Flash =
      Number.isFinite(numericPrev) && Number.isFinite(numericNext)
        ? numericNext > numericPrev
          ? "up"
          : numericNext < numericPrev
            ? "down"
            : null
        : null;

    prev.current = value;
    setDisplay(value);

    if (reduceMotion || !direction) return;

    setFlash(direction);
    const id = window.setTimeout(() => setFlash(null), 420);
    return () => window.clearTimeout(id);
  }, [value]);

  return (
    <span
      className={`rd-animated-value tabular-nums ${flash === "up" ? "rd-flash-up" : ""} ${
        flash === "down" ? "rd-flash-down" : ""
      } ${className}`.trim()}
    >
      {display}
    </span>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

/** Small dot cursor that grows into a "View" disc over project cards. Fine pointers only. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"dot" | "view">("dot");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    const move = (e: PointerEvent) => {
      if (ref.current) {
        ref.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      const target = (e.target as Element | null)?.closest("[data-cursor]");
      setMode(target ? "view" : "dot");
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-50 mix-blend-difference"
    >
      <div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[11px] text-black transition-[width,height] duration-300 ease-out ${
          mode === "view" ? "h-16 w-16" : "h-2 w-2"
        }`}
      >
        <span
          className={`transition-opacity duration-200 ${mode === "view" ? "opacity-100" : "opacity-0"}`}
        >
          View
        </span>
      </div>
    </div>
  );
}

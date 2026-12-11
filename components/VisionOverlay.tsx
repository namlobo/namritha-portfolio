"use client";

import React, { useEffect, useState } from "react";

interface BoxRect {
  top: number;
  left: number;
  width: number;
  height: number;
  label: string;
}

export function VisionOverlay() {
  const [enabled, setEnabled] = useState(true);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const [box, setBox] = useState<BoxRect | null>(null);

  useEffect(() => {
    if (!enabled) {
      setBox(null);
      return;
    }

    const mediaQuery = window.matchMedia("(pointer: coarse)");
    if (mediaQuery.matches) return;

    let rafId = 0;
    let latestEvent: MouseEvent | null = null;

    const updateFromMouse = () => {
      rafId = 0;
      if (!latestEvent) return;
      const { clientX, clientY } = latestEvent;
      setCoords({ x: Math.round(clientX), y: Math.round(clientY) });

      const target = document.elementFromPoint(clientX, clientY);
      const detectable = target?.closest("[data-detect]") as HTMLElement | null;

      if (detectable) {
        const rect = detectable.getBoundingClientRect();
        const label = detectable.getAttribute("data-detect") || "object 0.95";
        setBox({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
          label,
        });
      } else {
        setBox(null);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      latestEvent = e;
      if (!rafId) {
        rafId = requestAnimationFrame(updateFromMouse);
      }
    };

    const handleScroll = () => {
      if (latestEvent && !rafId) {
        rafId = requestAnimationFrame(updateFromMouse);
      }
    };

    const handleLeave = () => {
      setBox(null);
      setCoords(null);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  return (
    <>
      {/* Subtle bounding box layer */}
      {enabled && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-30 hidden md:block"
        >
          {box && (
            <div
              style={{
                transform: `translate3d(${box.left - 3}px, ${box.top - 3}px, 0)`,
                width: `${box.width + 6}px`,
                height: `${box.height + 6}px`,
              }}
              className="fixed top-0 left-0 border border-cyan/45 transition-[width,height] duration-75"
            >
              <span className="absolute -top-5 left-0 whitespace-nowrap bg-bg/90 border border-cyan/45 px-1.5 py-0.5 text-[10px] leading-none text-cyan/90">
                {box.label}
              </span>
              <span className="absolute -top-0.5 -left-0.5 h-1.5 w-1.5 border-t border-l border-phosphor/80" />
              <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 border-t border-r border-phosphor/80" />
              <span className="absolute -bottom-0.5 -left-0.5 h-1.5 w-1.5 border-b border-l border-phosphor/80" />
              <span className="absolute -bottom-0.5 -right-0.5 h-1.5 w-1.5 border-b border-r border-phosphor/80" />
            </div>
          )}
        </div>
      )}

      {/* Corner coordinate readout + vision toggle (in-memory state only) */}
      <div className="fixed bottom-16 right-4 z-40 flex items-center gap-2 rounded border border-cyan/25 bg-surface/92 px-2.5 py-1.5 text-[11px] backdrop-blur-md shadow-lg">
        {enabled && coords && (
          <span className="hidden sm:inline text-muted tabular-nums pr-2 border-r border-cyan/15">
            x: <span className="text-ink">{coords.x}</span> y:{" "}
            <span className="text-ink">{coords.y}</span>
          </span>
        )}
        <button
          type="button"
          onClick={() => setEnabled((prev) => !prev)}
          aria-pressed={enabled}
          className="flex items-center gap-1.5 text-xs focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              enabled ? "bg-phosphor" : "bg-muted"
            }`}
            aria-hidden="true"
          />
          <span className="text-muted">vision:</span>
          <span className={enabled ? "text-cyan" : "text-muted"}>
            {enabled ? "on" : "off"}
          </span>
        </button>
      </div>
    </>
  );
}

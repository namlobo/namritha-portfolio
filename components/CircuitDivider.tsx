"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface CircuitDividerProps {
  variant?: "a" | "b";
}

export function CircuitDivider({ variant = "a" }: CircuitDividerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 92%", "end 32%"],
  });

  const pulseProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const nodeOpacity = useTransform(scrollYProgress, [0.55, 0.95], [0.25, 1]);

  const mainPath =
    variant === "a"
      ? "M 16 24 H 280 L 308 38 H 680 L 708 24 H 1184"
      : "M 16 36 H 360 L 388 20 H 820 L 848 36 H 1184";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative z-10 mx-auto max-w-[1200px] px-6 py-2 select-none"
    >
      <div className="relative h-12 w-full">
        <svg
          viewBox="0 0 1200 56"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          <path
            d={mainPath}
            stroke="rgba(61, 224, 255, 0.14)"
            strokeWidth="1.25"
          />

          {!prefersReducedMotion && (
            <motion.path
              d={mainPath}
              stroke="url(#pcb-pulse-grad)"
              strokeWidth="1.8"
              strokeLinecap="round"
              style={{ pathLength: pulseProgress }}
            />
          )}

          <circle
            cx="16"
            cy={variant === "a" ? 24 : 36}
            r="3"
            fill="#0A1117"
            stroke="#3DE0FF"
            strokeWidth="1.25"
          />

          <motion.circle
            cx="1184"
            cy={variant === "a" ? 24 : 36}
            r="4"
            fill="#0A1117"
            stroke="#4ADE80"
            strokeWidth="1.5"
            style={prefersReducedMotion ? undefined : { opacity: nodeOpacity }}
          />

          <defs>
            <linearGradient id="pcb-pulse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0B1F3A" stopOpacity="0.1" />
              <stop offset="65%" stopColor="#3DE0FF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#4ADE80" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

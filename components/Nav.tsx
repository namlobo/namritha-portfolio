"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PixelFolderIcon } from "./PixelIcons";

const NAV_ITEMS = [
  { id: "about", label: "about" },
  { id: "projects", label: "projects" },
  { id: "experience", label: "experience" },
  { id: "skills", label: "skills" },
  { id: "contact", label: "contact" },
];

export function Nav({ onOpenCommand }: { onOpenCommand?: () => void }) {
  const [activeId, setActiveId] = useState<string>("about");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-cyan/12 bg-bg/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-3">
        <a
          href="#hero"
          className="group flex items-center gap-2 text-xs tracking-wider text-ink focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
        >
          <PixelFolderIcon open className="h-4 w-4 shrink-0" />
          <span className="text-phosphor">~/</span>
          <span className="font-semibold text-ink group-hover:text-cyan transition-colors">
            namritha
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative px-2.5 py-1.5 text-xs transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan ${
                  isActive ? "text-cyan" : "text-muted hover:text-ink"
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2 bottom-0.5 h-[2px] bg-gradient-to-r from-cyan via-teal to-phosphor"
                  />
                )}
              </a>
            );
          })}

          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              className="ml-2 hidden md:inline-flex items-center gap-1.5 rounded border border-cyan/20 bg-surface/80 px-2.5 py-1 text-[11px] text-muted hover:border-cyan/50 hover:text-cyan transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
              title="Focus terminal command bar (Ctrl+K or /)"
            >
              <span className="text-phosphor">&gt;_</span>
              <span>ctrl+k</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

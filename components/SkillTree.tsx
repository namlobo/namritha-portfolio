"use client";

import React, { useState } from "react";
import { portfolioContent } from "@/data/content";
import { PixelFolderIcon } from "./PixelIcons";

export function SkillTree() {
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    portfolioContent.skills.forEach((group) => {
      initial[group.id] = true;
    });
    return initial;
  });

  const toggleFolder = (id: string) => {
    setOpenFolders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAll = (state: boolean) => {
    const next: Record<string, boolean> = {};
    portfolioContent.skills.forEach((group) => {
      next[group.id] = state;
    });
    setOpenFolders(next);
  };

  return (
    <section id="skills" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs text-phosphor tracking-wider uppercase mb-1">
              04. skills
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Skills
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setAll(true)}
              className="rounded border border-cyan/20 bg-surface px-2.5 py-1 text-muted hover:text-cyan hover:border-cyan/50 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
            >
              expand all
            </button>
            <button
              type="button"
              onClick={() => setAll(false)}
              className="rounded border border-cyan/20 bg-surface px-2.5 py-1 text-muted hover:text-cyan hover:border-cyan/50 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
            >
              collapse all
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-cyan/20 bg-surface/90 p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-2 text-xs text-cyan border-b border-cyan/10 pb-3">
            <PixelFolderIcon open className="h-4 w-4" />
            <span>~/skills</span>
          </div>

          <div className="space-y-3">
            {portfolioContent.skills.map((group, groupIdx) => {
              const isOpen = Boolean(openFolders[group.id]);
              const isLast = groupIdx === portfolioContent.skills.length - 1;
              const branchPrefix = isLast ? "└──" : "├──";

              return (
                <div key={group.id} className="space-y-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFolder(group.id)}
                    data-detect="directory 0.94"
                    className="group flex w-full items-center gap-2.5 text-left text-xs sm:text-sm py-1 hover:text-cyan transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
                  >
                    <span className="text-muted select-none">{branchPrefix}</span>
                    <PixelFolderIcon open={isOpen} className="h-4 w-4 shrink-0" />
                    <span className="font-semibold text-ink group-hover:text-cyan">
                      {group.folder}
                    </span>
                    <span className="text-[11px] text-muted">
                      ({group.items.length})
                    </span>
                  </button>

                  {isOpen && (
                    <div className="ml-6 sm:ml-8 pl-4 border-l border-cyan/15 flex flex-wrap gap-2 py-1">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          data-detect="skill 0.91"
                          className="trippy-card rounded border border-cyan/20 bg-bg/90 px-3 py-1 text-xs text-ink/95 hover:border-cyan/60 hover:text-cyan transition-colors cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

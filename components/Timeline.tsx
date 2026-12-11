"use client";

import React from "react";
import { portfolioContent } from "@/data/content";

export function Timeline() {
  const items = portfolioContent.experience;

  return (
    <section id="experience" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-10">
          <p className="text-xs text-phosphor tracking-wider uppercase mb-1">
            03. experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Experience &amp; Leadership
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-6">
          {/* Vertical glowing trace line */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-cyan via-teal/60 to-phosphor/30"
          />

          {items.map((item) => {
            const isExperience = item.kind === "experience";
            return (
              <div key={item.id} className="relative">
                {/* Glowing year/node marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[21px] sm:-left-[25px] top-5 h-3 w-3 rounded-full border ${
                    isExperience
                      ? "border-phosphor bg-phosphor/30 shadow-[0_0_12px_rgba(74,222,128,0.8)]"
                      : "border-cyan bg-cyan/25 shadow-[0_0_10px_rgba(61,224,255,0.6)]"
                  }`}
                />

                <div
                  data-detect={`${item.kind} 0.95`}
                  className={`trippy-card rounded-lg border bg-surface/90 transition-colors ${
                    isExperience
                      ? "border-cyan/25 p-6"
                      : "border-cyan/15 px-5 py-4"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3
                        className={`font-display font-semibold text-ink ${
                          isExperience ? "text-xl" : "text-base"
                        }`}
                      >
                        {item.role}
                      </h3>
                      <p className="text-xs sm:text-sm text-cyan mt-0.5">
                        {item.organization}
                      </p>
                    </div>
                    {item.period && (
                      <span className="rounded border border-phosphor/35 bg-phosphor/10 px-2.5 py-0.5 text-xs text-phosphor">
                        {item.period}
                      </span>
                    )}
                  </div>

                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-ink/90 leading-relaxed">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-teal mt-0.5 shrink-0">&gt;</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

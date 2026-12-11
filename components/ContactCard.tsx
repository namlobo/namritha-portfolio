"use client";

import React, { useMemo, useState } from "react";
import { portfolioContent } from "@/data/content";
import { PixelAvatar, PixelFolderIcon } from "./PixelIcons";

// Decorative contribution heatmap generator (purely visual, deterministic, not real GitHub API metrics)
function buildDecorativeHeatmap(weeks = 26, days = 7): number[][] {
  const grid: number[][] = [];
  for (let w = 0; w < weeks; w += 1) {
    const col: number[] = [];
    for (let d = 0; d < days; d += 1) {
      const seed = ((w * 17 + d * 31 + w * d) % 11);
      const level = seed < 3 ? 0 : seed < 6 ? 1 : seed < 8 ? 2 : seed < 10 ? 3 : 4;
      col.push(level);
    }
    grid.push(col);
  }
  return grid;
}

const HEATMAP_COLORS = [
  "bg-[#0D1821]",
  "bg-[#0B3B48]",
  "bg-[#0E6D75]",
  "bg-[#14B8A6]",
  "bg-[#4ADE80]",
];

export function ContactCard() {
  const { profile, contact } = portfolioContent;
  const [copied, setCopied] = useState(false);

  // Decorative contribution-style grid (labelled as decorative)
  const heatmap = useMemo(() => buildDecorativeHeatmap(28, 7), []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-8">
          <p className="text-xs text-phosphor tracking-wider uppercase mb-1">
            05. contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Contact
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: GitHub-style profile card */}
          <div
            data-detect="profile 0.97"
            className="lg:col-span-4 trippy-card rounded-lg border border-cyan/25 bg-surface/90 p-6 space-y-5"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-lg border border-cyan/30 bg-bg p-1 shrink-0">
                <PixelAvatar className="h-20 w-20" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  {profile.name}
                </h3>
                <p className="text-xs text-cyan">@{contact.githubHandle}</p>
                <p className="text-xs text-muted mt-1">{profile.location}</p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-ink/90">
              {profile.tagline}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-cyan/10 text-xs">
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                data-detect="link 0.99"
                className="trippy-card flex items-center justify-between rounded border border-cyan/20 bg-bg/90 px-3.5 py-2.5 text-ink hover:border-cyan/60 hover:text-cyan transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
              >
                <span>GitHub</span>
                <span className="text-muted">@{contact.githubHandle} -&gt;</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                data-detect="link 0.99"
                className="trippy-card flex items-center justify-between rounded border border-cyan/20 bg-bg/90 px-3.5 py-2.5 text-ink hover:border-cyan/60 hover:text-cyan transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
              >
                <span>LinkedIn</span>
                <span className="text-muted">in/namritha-lobo -&gt;</span>
              </a>

              <div className="flex items-stretch gap-2">
                <a
                  href={`mailto:${contact.email}`}
                  data-detect="link 0.99"
                  className="trippy-card flex-1 flex items-center justify-between rounded border border-cyan/20 bg-bg/90 px-3.5 py-2.5 text-ink hover:border-cyan/60 hover:text-cyan transition-colors truncate focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
                >
                  <span className="truncate">{contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-detect="action 0.96"
                  className="rounded border border-phosphor/40 bg-phosphor/10 px-3 py-2 text-xs text-phosphor hover:bg-phosphor/20 transition-colors shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
                >
                  {copied ? "copied" : "copy"}
                </button>
              </div>
            </div>
          </div>

          {/* Right: README-style panel with decorative contribution heatmap */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-lg border border-cyan/20 bg-surface/90 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-cyan/10 pb-3 text-xs text-muted">
                <span>namlobo / README.md</span>
                <span className="text-phosphor">OPEN TO ROLES</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-ink/90">
                <p className="text-cyan font-semibold">
                  # Hi, I&apos;m Namritha
                </p>
                <p>
                  Final-year Computer Science student at PES University (CGPA 9.01) targeting product-company software engineering roles across backend, distributed systems, cloud security, and AI.
                </p>
                <p className="text-muted">
                  Best ways to reach me: email (<code className="text-ink/85">namrithalobo05@gmail.com</code>) or LinkedIn. You can also run <code className="text-cyan">email</code>, <code className="text-cyan">open github</code>, or <code className="text-cyan">open linkedin</code> in the command bar below.
                </p>
              </div>
            </div>

            {/* Decorative contribution-style heatmap (generated, non-API) */}
            <div className="rounded-lg border border-cyan/20 bg-surface/80 backdrop-blur-sm p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-ink">recent activity</span>
                <span className="text-[11px] text-muted">
                  decorative pattern
                </span>
              </div>

              <div className="overflow-x-auto pb-1">
                <div className="inline-flex gap-1.5" aria-hidden="true">
                  {heatmap.map((col, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1.5">
                      {col.map((level, dIdx) => (
                        <span
                          key={dIdx}
                          className={`h-3 w-3 rounded-[2px] ${HEATMAP_COLORS[level]} border border-white/[0.03]`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-1.5 text-[10px] text-muted">
                <span>idle</span>
                {HEATMAP_COLORS.map((cls, i) => (
                  <span
                    key={i}
                    className={`h-2.5 w-2.5 rounded-[2px] ${cls}`}
                    aria-hidden="true"
                  />
                ))}
                <span>active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

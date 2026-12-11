"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";

interface BootSequenceProps {
  visitorName: string;
  onVisitorChange: (name: string) => void;
}

function sanitizeVisitorInput(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9 _.-]/g, "").trim();
  return cleaned.slice(0, 24);
}

export function BootSequence({
  visitorName,
  onVisitorChange,
}: BootSequenceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState("");

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeVisitorInput(draftName);
    onVisitorChange(cleaned || "guest");
    setEditingName(false);
  };

  return (
    <section
      id="hero"
      className="relative pt-14 pb-12 sm:pt-20 sm:pb-16 overflow-hidden"
    >
      {/* Soft drifting ombré glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[920px] h-[460px] opacity-45"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [-20, 24, -20], y: [-8, 16, -8] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-8 top-4 h-72 w-72 rounded-full bg-navy blur-[110px]"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [20, -24, 20], y: [12, -12, 12] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-12 top-14 h-64 w-64 rounded-full bg-teal/25 blur-[110px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <div className="rounded-lg border border-cyan/20 bg-surface/80 shadow-[0_0_50px_-20px_rgba(61,224,255,0.2)] backdrop-blur-md">
          {/* Minimal console window bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan/10 px-4 py-2.5 text-xs text-muted">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-muted/35" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted/55" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan/65" />
              </div>
              <span className="text-ink/85">~/namritha</span>
            </div>

            <div className="flex items-center gap-3">
              {editingName ? (
                <form
                  onSubmit={handleNameSubmit}
                  className="flex items-center gap-1.5"
                >
                  <input
                    type="text"
                    maxLength={24}
                    autoFocus
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="your name"
                    aria-label="Enter visitor name"
                    className="w-28 bg-bg/80 border border-cyan/35 rounded px-2 py-0.5 text-[11px] text-ink focus:border-phosphor focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="text-[11px] text-phosphor hover:text-cyan transition-colors"
                  >
                    save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingName(false)}
                    className="text-[11px] text-muted hover:text-ink transition-colors"
                  >
                    cancel
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setDraftName(visitorName === "guest" ? "" : visitorName);
                    setEditingName(true);
                  }}
                  className="text-[11px] text-muted hover:text-cyan transition-colors"
                >
                  session: {visitorName}
                </button>
              )}
            </div>
          </div>

          {/* Clean resolved hero console */}
          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="text-phosphor">
                {visitorName !== "guest"
                  ? `welcome, ${visitorName}`
                  : "ready"}
              </span>
              <span className="text-muted">·</span>
              <span className="text-muted">
                {portfolioContent.profile.roleTarget}
              </span>
            </div>

            <div className="space-y-3">
              <h1
                data-detect="profile 0.99"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink"
              >
                {portfolioContent.profile.name}
              </h1>
              <p className="max-w-2xl text-sm sm:text-base text-cyan/85 leading-relaxed">
                {portfolioContent.profile.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                data-detect="action 0.98"
                className="trippy-card inline-flex items-center gap-2 rounded border border-cyan/45 bg-navy/55 px-5 py-2.5 text-xs sm:text-sm text-cyan hover:text-ink transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
              >
                <span className="text-phosphor">$</span>
                <span>view projects</span>
              </a>
              <a
                href="#contact"
                data-detect="link 0.97"
                className="trippy-card inline-flex items-center gap-2 rounded border border-cyan/20 bg-bg/70 px-5 py-2.5 text-xs sm:text-sm text-ink hover:border-teal/60 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
              >
                <span className="text-teal">&gt;</span>
                <span>contact</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cyan/10 pt-4 text-xs text-muted">
              <div className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-phosphor/85"
                  aria-hidden="true"
                />
                <span>PES University · B.Tech CS (CGPA 9.01)</span>
              </div>
              <span className="hidden sm:inline text-muted">
                press <code className="text-cyan">/</code> for command palette
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

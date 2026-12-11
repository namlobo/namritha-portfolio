"use client";

import React from "react";
import { portfolioContent } from "@/data/content";

export function AboutSection({ visitorName }: { visitorName: string }) {
  const { profile, education } = portfolioContent;

  return (
    <section id="about" className="relative z-10 py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-8">
          <p className="text-xs text-phosphor tracking-wider uppercase mb-1">
            01. about
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            About
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Bio & Coursework */}
          <div className="lg:col-span-7 space-y-6">
            <div className="trippy-card rounded-lg border border-cyan/20 bg-surface/80 backdrop-blur-sm p-6 space-y-4">
              {visitorName !== "guest" && (
                <div className="text-xs text-phosphor border-b border-cyan/10 pb-2.5">
                  welcome, {visitorName}
                </div>
              )}
              <p className="text-sm leading-relaxed text-ink/95">
                {profile.bio}
              </p>
            </div>

            <div className="rounded-lg border border-cyan/15 bg-surface/70 backdrop-blur-sm p-5 space-y-3">
              <p className="text-xs text-muted uppercase tracking-wider">
                relevant coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded border border-cyan/20 bg-bg/75 px-2.5 py-1 text-xs text-ink/90 hover:border-cyan/50 hover:text-cyan transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Education & Scholarship */}
          <div className="lg:col-span-5 space-y-4">
            <div
              data-detect="education 0.96"
              className="trippy-card rounded-lg border border-cyan/20 bg-surface/80 backdrop-blur-sm p-5 space-y-2"
            >
              <div className="flex items-center justify-between text-xs text-cyan">
                <span>EDUCATION</span>
                <span className="text-muted">{education.period}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {education.institution}
              </h3>
              <p className="text-xs text-ink/85">{education.degree}</p>
              <div className="pt-2 flex items-center gap-2 text-xs">
                <span className="text-muted">CGPA:</span>
                <span className="rounded border border-phosphor/40 bg-phosphor/10 px-2 py-0.5 text-phosphor font-semibold">
                  {education.cgpa}
                </span>
              </div>
            </div>

            <div
              data-detect="achievement 0.95"
              className="trippy-card rounded-lg border border-teal/25 bg-surface/80 backdrop-blur-sm p-5 space-y-2"
            >
              <div className="flex items-center justify-between text-xs text-teal">
                <span>ACHIEVEMENT</span>
                <span className="text-phosphor">TOP 20%</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {education.achievement.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted">
                {education.achievement.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

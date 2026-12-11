"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioContent, ProjectItem } from "@/data/content";
import { PixelFolderIcon } from "./PixelIcons";

interface JewelCaseRowProps {
  selectedId: string;
  onSelectProject: (id: string) => void;
}

export function JewelCaseRow({
  selectedId,
  onSelectProject,
}: JewelCaseRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const projects = portfolioContent.projects;
  const activeProject: ProjectItem =
    projects.find((project) => project.id === selectedId) ?? projects[0];

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let offset = 0;
    const columnCount = window.matchMedia("(min-width: 900px)").matches ? 3 : 1;

    switch (event.key) {
      case "ArrowRight":
        offset = 1;
        break;
      case "ArrowLeft":
        offset = -1;
        break;
      case "ArrowDown":
        offset = columnCount;
        break;
      case "ArrowUp":
        offset = -columnCount;
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        onSelectProject(projects[index].id);
        return;
      default:
        return;
    }

    event.preventDefault();
    const nextIndex = (index + offset + projects.length) % projects.length;
    const nextProject = projects[nextIndex];
    onSelectProject(nextProject.id);
    document.getElementById(`jewel-case-${nextProject.id}`)?.focus();
  };

  const renderLinks = (project: ProjectItem) => {
    if (project.links?.length) {
      return project.links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          data-detect="link 0.99"
          className="trippy-card flex min-w-0 flex-1 items-center justify-between gap-3 rounded border border-cyan/40 bg-surface px-4 py-2.5 text-xs text-cyan transition-colors hover:text-ink focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
        >
          <span>{link.label}</span>
          <span aria-hidden="true">-&gt;</span>
        </a>
      ));
    }

    if (project.githubUrl) {
      return (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          data-detect="link 0.99"
          className="trippy-card inline-flex items-center justify-between gap-3 rounded border border-cyan/40 bg-surface px-4 py-2.5 text-xs text-cyan transition-colors hover:text-ink focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
        >
          <span>open repository on github</span>
          <span aria-hidden="true">-&gt;</span>
        </a>
      );
    }

    return (
      <div className="rounded border border-cyan/15 bg-surface/60 px-4 py-2.5 text-xs text-muted">
        repository: private / research in progress
      </div>
    );
  };

  return (
    <section id="projects" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs uppercase tracking-wider text-phosphor">
              02. projects
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Projects
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted">
            <PixelFolderIcon className="h-3.5 w-3.5" />
            <span>arrow keys to cycle · click or enter to inspect</span>
          </div>
        </div>

        <div
          className="grid grid-cols-1 gap-6 min-[900px]:grid-cols-3"
          style={{ perspective: "1400px" }}
        >
          {projects.map((project, index) => {
            const isSelected = project.id === activeProject.id;

            return (
              <button
                key={project.id}
                id={`jewel-case-${project.id}`}
                type="button"
                data-detect={`project ${project.detectConfidence}`}
                aria-label={`${project.title}, ${project.period}`}
                aria-pressed={isSelected}
                onClick={() => onSelectProject(project.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`jewel-case-card relative flex h-[270px] min-w-0 flex-col rounded-md border bg-surface/75 text-left backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
                  isSelected
                    ? "border-cyan shadow-[0_0_22px_-8px_rgba(61,224,255,0.65)]"
                    : "border-cyan/35"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 flex w-[14px] items-center justify-center border-r border-cyan/25 bg-white/[0.035]"
                >
                  <span className="rotate-90 whitespace-nowrap text-[9px] tracking-wider text-cyan/75">
                    DISC 0{index + 1}
                  </span>
                </span>

                <span className="flex min-h-0 flex-1 flex-col pl-[34px] pr-5 py-5">
                  <span className="text-right text-[11px] text-muted">
                    {project.period}
                  </span>

                  <span className="mt-3 font-display text-sm font-bold leading-5 text-ink">
                    {project.title}
                  </span>

                  <span className="mt-3 flex flex-wrap content-start gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-cyan/20 bg-bg/55 px-1.5 py-0.5 text-[10px] leading-4 text-teal"
                      >
                        {tag}
                      </span>
                    ))}
                  </span>

                  <span className="mt-auto flex items-end justify-between gap-2 pt-3">
                    <span className="whitespace-nowrap font-mono text-[10px] text-muted">
                      cat {project.commandAlias}
                    </span>
                    {project.badge && (
                      <span className="max-w-[155px] rounded border border-phosphor/35 bg-phosphor/10 px-1.5 py-1 text-right text-[9px] leading-3 text-phosphor">
                        {project.badge}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <motion.article
          key={activeProject.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          data-detect={`expanded-project ${activeProject.detectConfidence}`}
          className="trippy-card mt-8 overflow-hidden rounded-lg border border-cyan/30 bg-surface/90 shadow-[0_0_40px_-20px_rgba(61,224,255,0.28)]"
        >
          <div className="grid grid-cols-1 min-[900px]:grid-cols-2">
            <div className="flex flex-col items-start gap-5 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded border border-cyan/30 bg-navy/60 px-2.5 py-0.5 text-cyan">
                  {activeProject.period}
                </span>
                <span className="text-muted">
                  alias:{" "}
                  <code className="text-phosphor">
                    {activeProject.commandAlias}
                  </code>
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {activeProject.title}
              </h3>

              <ul className="space-y-3 text-sm leading-relaxed text-ink/90">
                {activeProject.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="flex items-start gap-3">
                    <span className="mt-1 shrink-0 text-phosphor">&gt;</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex w-full flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    data-detect="tech 0.92"
                    className="rounded border border-cyan/20 bg-bg px-2.5 py-1 text-xs text-teal"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex w-full flex-wrap gap-2 pt-1">
                {renderLinks(activeProject)}
              </div>
            </div>

            <div className="min-w-0 border-t border-cyan/15 p-6 sm:p-8 min-[900px]:border-l min-[900px]:border-t-0">
              <div className="mb-4 flex items-center justify-between border-b border-cyan/10 pb-2 text-[11px] text-muted">
                <span>architecture</span>
                <span className="text-cyan">overview</span>
              </div>
              <div className="min-w-0 overflow-x-auto rounded border border-cyan/15 bg-bg/60 p-4">
                <pre className="w-max min-w-full py-2 text-xs leading-relaxed text-cyan sm:text-sm">
                  {activeProject.motif.join("\n")}
                </pre>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

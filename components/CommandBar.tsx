"use client";

import React, { useEffect, useRef, useState } from "react";
import { portfolioContent } from "@/data/content";

interface CommandBarProps {
  visitorName: string;
  onSelectProject: (id: string) => void;
  focusTrigger?: number;
}

interface OutputEntry {
  id: number;
  command: string;
  lines: string[];
  tone?: "normal" | "error" | "success";
}

const BASE_COMMANDS = [
  "help",
  "whoami",
  "ls projects",
  "ls skills",
  "cat attack-paths",
  "cat streamlog",
  "cat biasscope",
  "cat unisync",
  "cat poster-genre",
  "cat habit-tracker",
  "open github",
  "open linkedin",
  "email",
  "whale",
  "goto hero",
  "goto about",
  "goto projects",
  "goto experience",
  "goto skills",
  "goto contact",
  "clear",
];

export function CommandBar({
  visitorName,
  onSelectProject,
  focusTrigger = 0,
}: CommandBarProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [outputs, setOutputs] = useState<OutputEntry[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (focusTrigger > 0) {
      inputRef.current?.focus();
    }
  }, [focusTrigger]);

  // Global keyboard shortcuts: Ctrl+K, /, and Esc
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingElsewhere =
        target &&
        target !== inputRef.current &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        return;
      }

      if (e.key === "/" && !isTypingElsewhere) {
        e.preventDefault();
        inputRef.current?.focus();
        return;
      }

      if (e.key === "Escape" && panelOpen) {
        setPanelOpen(false);
        inputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [panelOpen]);

  const appendOutput = (
    command: string,
    lines: string[],
    tone: "normal" | "error" | "success" = "normal"
  ) => {
    const id = nextIdRef.current++;
    setOutputs((prev) => [...prev.slice(-7), { id, command, lines, tone }]);
    setPanelOpen(true);
  };

  const runCommand = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);
    setInput("");

    const lower = trimmed.toLowerCase();
    const parts = lower.split(/\s+/);
    const cmd = parts[0];
    const arg = parts.slice(1).join(" ");

    if (lower === "clear") {
      setOutputs([]);
      setPanelOpen(false);
      return;
    }

    if (lower === "help") {
      appendOutput(trimmed, [
        "Available commands:",
        "  help              list commands",
        "  whoami            short bio & education",
        "  ls projects       list all six projects",
        "  cat <project>     attack-paths | streamlog | biasscope | unisync | poster-genre | habit-tracker",
        "  ls skills         print the skills file tree",
        "  open github       open GitHub profile in a new tab",
        "  open linkedin     open LinkedIn profile in a new tab",
        "  email             copy email address to clipboard",
        "  whale             trigger whale animation",
        "  goto <section>    about | projects | experience | skills | contact",
        "  clear             clear output",
      ]);
      return;
    }

    if (lower === "whoami") {
      appendOutput(trimmed, [
        `${portfolioContent.profile.name} (${portfolioContent.education.institution}, ${portfolioContent.education.period})`,
        `CGPA: ${portfolioContent.education.cgpa} · ${portfolioContent.profile.location}`,
        portfolioContent.profile.tagline,
      ]);
      return;
    }

    if (lower === "ls projects" || lower === "ls") {
      appendOutput(
        trimmed,
        portfolioContent.projects.map(
          (p, i) =>
            `0${i + 1}  ${p.commandAlias.padEnd(14, " ")}  ${p.title} (${p.period})`
        )
      );
      return;
    }

    if (lower === "ls skills") {
      const treeLines = ["~/skills"];
      portfolioContent.skills.forEach((group, idx) => {
        const prefix =
          idx === portfolioContent.skills.length - 1 ? "└──" : "├──";
        treeLines.push(
          `${prefix} ${group.folder.padEnd(16, " ")} ${group.items.join(", ")}`
        );
      });
      appendOutput(trimmed, treeLines);
      return;
    }

    if (cmd === "cat") {
      const matched = portfolioContent.projects.find(
        (p) => p.commandAlias === arg || p.id === arg
      );
      if (!matched) {
        appendOutput(
          trimmed,
          [
            `cat: ${arg || "<missing>"}: no such project. Try: attack-paths, streamlog, biasscope, unisync, poster-genre, habit-tracker`,
          ],
          "error"
        );
        return;
      }
      onSelectProject(matched.id);
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      appendOutput(
        trimmed,
        [
          `${matched.title} (${matched.period})${
            matched.badge ? ` [${matched.badge}]` : ""
          }`,
          `tags: ${matched.tags.join(", ")}`,
          ...matched.bullets.map((b) => `- ${b}`),
        ],
        "success"
      );
      return;
    }

    if (lower === "open github") {
      window.open(portfolioContent.contact.github, "_blank", "noopener,noreferrer");
      appendOutput(
        trimmed,
        [`opened ${portfolioContent.contact.github} in a new tab.`],
        "success"
      );
      return;
    }

    if (lower === "open linkedin") {
      window.open(
        portfolioContent.contact.linkedin,
        "_blank",
        "noopener,noreferrer"
      );
      appendOutput(
        trimmed,
        [`opened ${portfolioContent.contact.linkedin} in a new tab.`],
        "success"
      );
      return;
    }

    if (lower === "email") {
      try {
        await navigator.clipboard.writeText(portfolioContent.contact.email);
        appendOutput(
          trimmed,
          [`copied ${portfolioContent.contact.email} to clipboard.`],
          "success"
        );
      } catch {
        appendOutput(trimmed, [
          `email: ${portfolioContent.contact.email}`,
        ]);
      }
      return;
    }

    if (lower === "whale") {
      window.dispatchEvent(new CustomEvent("nam:whale-trick"));
      appendOutput(
        trimmed,
        ["whale.service: executing barrel roll + bubble burst."],
        "success"
      );
      return;
    }

    if (cmd === "goto") {
      const validSections = [
        "hero",
        "about",
        "projects",
        "experience",
        "skills",
        "contact",
      ];
      if (!validSections.includes(arg)) {
        appendOutput(
          trimmed,
          [`goto: unknown section '${arg}'. Try: ${validSections.join(", ")}`],
          "error"
        );
        return;
      }
      document.getElementById(arg)?.scrollIntoView({ behavior: "smooth" });
      appendOutput(trimmed, [`navigated to #${arg}`], "success");
      return;
    }

    appendOutput(trimmed, [`command not found: ${trimmed}. try help`], "error");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = BASE_COMMANDS.find((c) => c.startsWith(val));
      if (match) {
        setInput(match);
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }

    if (e.key === "Escape") {
      setPanelOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 border-t border-cyan/25 bg-bg/92 backdrop-blur-md">
      {/* Dismissible output drawer above prompt */}
      {panelOpen && outputs.length > 0 && (
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-3">
          <div className="rounded-t-lg border border-b-0 border-cyan/25 bg-surface/98 p-4 shadow-2xl max-h-64 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-cyan/15 pb-2 mb-3 text-[11px] text-muted">
              <span>stdout // terminal output</span>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="text-cyan hover:text-phosphor transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
              >
                [esc to close]
              </button>
            </div>
            <div className="space-y-3 text-xs">
              {outputs.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <div className="text-muted">
                    <span className="text-phosphor">$</span> {entry.command}
                  </div>
                  <div
                    className={`space-y-0.5 pl-3 whitespace-pre-wrap ${
                      entry.tone === "error"
                        ? "text-cyan"
                        : entry.tone === "success"
                        ? "text-phosphor"
                        : "text-ink/90"
                    }`}
                  >
                    {entry.lines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Docked command prompt */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runCommand(input);
        }}
        className="mx-auto flex max-w-[1200px] items-center gap-2.5 px-4 sm:px-6 py-2.5 text-xs"
      >
        <span className="text-phosphor shrink-0 font-semibold">
          {visitorName}@namritha:~$
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Interactive terminal command bar"
          placeholder="try 'help', 'ls projects', 'cat biasscope'... (Tab to autocomplete)"
          autoComplete="off"
          spellCheck={false}
          className="flex-1 min-w-0 bg-transparent text-ink placeholder:text-muted/65 focus:outline-none"
        />
        <div className="hidden sm:flex items-center gap-2 text-[11px] text-muted shrink-0">
          {outputs.length > 0 && !panelOpen && (
            <button
              type="button"
              onClick={() => setPanelOpen(true)}
              className="text-cyan hover:text-phosphor"
            >
              [show output]
            </button>
          )}
          <span className="border border-cyan/20 rounded px-1.5 py-0.5">
            / or ctrl+k
          </span>
        </div>
      </form>
    </div>
  );
}

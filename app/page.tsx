"use client";

import React, { useState } from "react";
import { portfolioContent } from "@/data/content";
import { Nav } from "@/components/Nav";
import { AsciiWhale } from "@/components/AsciiWhale";
import { BootSequence } from "@/components/BootSequence";
import { CircuitDivider } from "@/components/CircuitDivider";
import { AboutSection } from "@/components/AboutSection";
import { JewelCaseRow } from "@/components/JewelCaseRow";
import { Timeline } from "@/components/Timeline";
import { SkillTree } from "@/components/SkillTree";
import { ContactCard } from "@/components/ContactCard";
import { VisionOverlay } from "@/components/VisionOverlay";
import { CommandBar } from "@/components/CommandBar";

export default function HomePage() {
  const [visitorName, setVisitorName] = useState("guest");
  const [selectedProjectId, setSelectedProjectId] = useState(
    portfolioContent.projects[0].id
  );
  const [commandFocusTick, setCommandFocusTick] = useState(0);

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen flex flex-col pb-14">
      <AsciiWhale />
      <VisionOverlay />

      <Nav onOpenCommand={() => setCommandFocusTick((n) => n + 1)} />

      <main className="relative z-10 flex-1">
        <BootSequence
          visitorName={visitorName}
          onVisitorChange={setVisitorName}
        />

        <CircuitDivider variant="a" />

        <AboutSection visitorName={visitorName} />

        <CircuitDivider variant="b" />

        <JewelCaseRow
          selectedId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />

        <CircuitDivider variant="a" />

        <Timeline />

        <CircuitDivider variant="b" />

        <SkillTree />

        <CircuitDivider variant="a" />

        <ContactCard />
      </main>

      <footer className="relative z-10 border-t border-cyan/15 bg-bg/60 py-8 mb-6">
        <div className="mx-auto max-w-[1200px] px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
          <span>built with Next.js · deployed on Vercel</span>
          <span>{currentYear} · namritha</span>
        </div>
      </footer>

      <CommandBar
        visitorName={visitorName}
        onSelectProject={setSelectedProjectId}
        focusTrigger={commandFocusTick}
      />
    </div>
  );
}

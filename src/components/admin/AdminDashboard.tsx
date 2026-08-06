"use client";

import { useState } from "react";
import type { SiteContent } from "@/types";
import { cn } from "@/lib/utils";
import { LogoutButton } from "./LogoutButton";
import { TechStackEditor } from "./TechStackEditor";
import { ExperienceEditor } from "./ExperienceEditor";
import { ProjectsEditor } from "./ProjectsEditor";
import { ResumeEditor } from "./ResumeEditor";

const TABS = ["Tech Stack", "Experience", "Projects", "Resume"] as const;
type Tab = (typeof TABS)[number];

interface AdminDashboardProps {
  initialContent: SiteContent;
}

export function AdminDashboard({ initialContent }: AdminDashboardProps) {
  const [tab, setTab] = useState<Tab>("Tech Stack");

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Admin</h1>
        <LogoutButton />
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto border-b border-border">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "shrink-0 px-3 py-2 text-sm font-medium transition-colors",
              tab === t
                ? "border-b-2 border-accent text-foreground"
                : "text-secondary hover:text-foreground"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "Tech Stack" && (
          <TechStackEditor initial={initialContent.techStack} />
        )}
        {tab === "Experience" && (
          <ExperienceEditor initial={initialContent.experiences} />
        )}
        {tab === "Projects" && (
          <ProjectsEditor initial={initialContent.projects} />
        )}
        {tab === "Resume" && (
          <ResumeEditor initial={initialContent.resumeUrl} />
        )}
      </div>
    </main>
  );
}

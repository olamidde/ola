"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { CompanyLogo } from "@/components/ui/company-logo";
import { TechBadge } from "@/components/ui/tech-badge";
import { experiences, type Experience } from "@/content/experience";
import { cn } from "@/lib/utils";

function ExperienceRow({ experience }: { experience: Experience }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <li
      className={cn(
        "-mx-3 rounded-xl transition-colors",
        open ? "bg-muted/40" : "hover:bg-muted/40"
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="group flex w-full cursor-pointer items-start gap-3 rounded-xl px-3 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <span className="min-w-0 flex-1">
            <span className="flex items-start justify-between gap-4">
              <span className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                <CompanyLogo company={experience.company} />
                <span className="min-w-0 font-medium text-foreground">
                  {experience.company}
                </span>
              </span>
              <span className="mt-1 hidden shrink-0 font-mono text-xs tabular-nums text-muted-foreground sm:block">
                {experience.period}
              </span>
            </span>
            <span className="mt-1 flex items-baseline justify-between gap-3 text-sm text-muted-foreground">
              <span>
                {experience.role} · {experience.location}
              </span>
              <span className="shrink-0 font-mono text-xs tabular-nums sm:hidden">
                {experience.period}
              </span>
            </span>
          </span>
          <ChevronDown
            aria-hidden
            className={cn(
              "mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-foreground",
              open && "rotate-180 text-foreground"
            )}
          />
        </button>
      </h3>
      <div
        id={panelId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none",
          open
            ? "visible grid-rows-[1fr] opacity-100"
            : "invisible grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-3 pb-4">
            <p className="text-sm leading-relaxed text-foreground/85">
              {experience.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {experience.technologies.map((tech) => (
                <TechBadge
                  key={tech.name}
                  name={tech.name}
                  iconType={tech.iconType}
                  className="text-muted-foreground grayscale"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function ExperienceList() {
  return (
    <ol className="space-y-1">
      {experiences.map((experience) => (
        <ExperienceRow
          key={`${experience.company}-${experience.period}`}
          experience={experience}
        />
      ))}
    </ol>
  );
}

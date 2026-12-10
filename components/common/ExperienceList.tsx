import { CalendarDays, ChevronDown, MapPin } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import TechBadge from "@/components/ui/tech-badge";
import type { ExperienceType } from "@/data/experience-info";
import { cn } from "@/lib/utils";

import Reveal from "./Revel";

const listClassName = "space-y-4 sm:space-y-5";
const entryClassName = "border-border bg-card rounded-2xl border shadow-xs";
const headerClassName = "w-full rounded-t-2xl px-4 py-4 text-left sm:px-5";

function ExperienceHeader({ experience }: { experience: ExperienceType }) {
  const { company, role, status, duration, location } = experience;

  return (
    <span className="grid min-w-0 flex-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-5">
      <span className="min-w-0">
        <span className="text-foreground block text-lg leading-snug font-semibold tracking-tight sm:text-xl">
          {role}
        </span>
        <span className="text-muted-foreground mt-1 flex flex-wrap items-center gap-2 text-base font-medium">
          {company}
          {status === "working" && (
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
              Working
            </span>
          )}
        </span>
      </span>

      <span className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-left text-sm leading-normal sm:flex-col sm:items-end sm:text-right">
        <span className="text-foreground inline-flex items-center gap-1.5 font-medium tabular-nums">
          <CalendarDays
            aria-hidden="true"
            className="text-muted-foreground size-4 shrink-0"
          />
          {duration}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          {location}
        </span>
      </span>
    </span>
  );
}

function ExperienceDetails({ experience }: { experience: ExperienceType }) {
  return (
    <div className="border-border grid gap-4 border-t px-4 py-4 sm:px-5 sm:py-5">
      <ul className="text-foreground/80 marker:text-muted-foreground/70 list-disc space-y-2.5 pl-5 text-base leading-relaxed">
        {experience.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className="border-border space-y-2.5 border-t pt-3.5">
        <p className="text-foreground text-base font-semibold">
          Technologies &amp; Tools
        </p>
        <div className="flex flex-wrap gap-2 [&_a]:h-8 [&_a]:text-sm">
          {experience.technologies.map((tech) => (
            <TechBadge key={tech} tech={tech} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ExperienceList({
  experiences,
  expandable = false,
}: {
  experiences: readonly ExperienceType[];
  expandable?: boolean;
}) {
  if (expandable) {
    return (
      <Accordion
        type="multiple"
        defaultValue={experiences.slice(0, 1).map(({ id }) => String(id))}
        className={listClassName}
      >
        {experiences.map((experience) => (
          <AccordionItem
            key={experience.id}
            value={String(experience.id)}
            className={cn(entryClassName, "last:border-b")}
          >
            <AccordionTrigger
              className={cn(
                headerClassName,
                "group hover:bg-muted/50 data-[state=open]:bg-muted/40 items-start gap-2.5 hover:no-underline focus-visible:ring-inset data-[state=closed]:rounded-b-2xl motion-safe:transition-colors motion-reduce:transition-none sm:gap-4 [&>svg]:hidden",
              )}
            >
              <ExperienceHeader experience={experience} />
              <span className="border-border bg-background text-muted-foreground grid size-8 shrink-0 place-items-center rounded-full border">
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 group-data-[state=open]:rotate-180 motion-safe:transition-transform motion-safe:duration-200"
                />
              </span>
            </AccordionTrigger>

            <AccordionContent className="motion-safe:animate-in motion-safe:fade-in-90 pb-0 motion-safe:duration-200">
              <ExperienceDetails experience={experience} />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  }

  return (
    <ol className={listClassName}>
      {experiences.map((experience) => (
        <li key={experience.id}>
          <Reveal variant="content">
            <article className={entryClassName}>
              <h2 className={cn(headerClassName, "bg-muted/40")}>
                <ExperienceHeader experience={experience} />
              </h2>
              <ExperienceDetails experience={experience} />
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

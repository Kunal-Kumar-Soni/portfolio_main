import { FaGithub } from "react-icons/fa";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Globe } from "lucide-react";

import { skillsIcon } from "@/components/ui/skills-icon";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { ProjectsCardInfoType } from "@/data/projects-cards-info";

export default function ProjectCard({
  title,
  name,
  description,
  image,
  technologies,
  socialLinks,
}: ProjectsCardInfoType) {
  const projectHref = `/projects/${name}`;

  return (
    <article className="group/card border-border bg-card hover:border-foreground/20 motion-safe:ease-portfolio relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-4xl border shadow-xs hover:shadow-md motion-safe:transition-[translate,border-color,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5">
      <div className="from-muted/75 to-card bg-linear-to-b p-2.5">
        <div className="border-border bg-muted relative aspect-video overflow-hidden rounded-xl border shadow-sm">
          <Image
            src={image}
            alt={`${title} application screenshot`}
            fill
            className="motion-safe:ease-portfolio object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/card:scale-[1.025]"
            sizes="(min-width: 768px) 336px, calc(100vw - 3.25rem)"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3.5 pt-0.5 pb-3.5 sm:px-4 sm:pb-4">
        <div className="flex items-center justify-between gap-2.5">
          <h3 className="text-foreground min-w-0 text-xl leading-snug font-semibold tracking-tight sm:text-[1.375rem]">
            <Link
              href={projectHref}
              className="focus-visible:after:ring-ring outline-none after:absolute after:inset-0 after:z-10 after:rounded-4xl focus-visible:after:ring-2 focus-visible:after:ring-inset"
            >
              {title}
            </Link>
          </h3>

          <div className="flex shrink-0 items-center gap-1.5">
            {socialLinks.map(({ label, link }) => {
              const isGitHub = label.toLowerCase() === "github";
              const action = isGitHub ? "GitHub" : label;
              const Icon = isGitHub ? FaGithub : Globe;

              return (
                <Tooltip key={link}>
                  <TooltipTrigger asChild>
                    <Link
                      href={link}
                      aria-label={`${title}: ${action}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-ring relative z-20 grid size-8 place-items-center rounded-lg border outline-none focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-colors"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent sideOffset={6}>{action}</TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </div>

        <p className="text-muted-foreground mt-1.5 line-clamp-2 text-base leading-relaxed">
          {description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          {skillsIcon(
            technologies,
            "border-border bg-muted/40 hover:bg-accent relative z-20 inline-flex size-7 items-center justify-center rounded-md border p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring motion-safe:transition-colors",
            1,
          )}

          <span
            aria-hidden="true"
            className="border-border bg-muted text-foreground pointer-events-none grid size-7 shrink-0 place-items-center rounded-lg border opacity-0 group-focus-within/card:opacity-100 group-[:hover]/card:opacity-100 motion-safe:-translate-x-1 motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:group-focus-within/card:translate-x-0 motion-safe:group-[:hover]/card:translate-x-0"
          >
            <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </article>
  );
}

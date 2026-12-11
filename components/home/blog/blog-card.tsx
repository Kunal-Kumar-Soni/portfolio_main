import Image from "next/image";
import Link from "next/link";

import { ArrowRight, CalendarDays } from "lucide-react";

import type { blogCardInfoType } from "@/data/blog-card-info";

export default function BlogCard({
  name,
  title,
  createdAt,
  image,
  types,
}: blogCardInfoType) {
  return (
    <article className="h-full min-w-0">
      <Link
        href={`/blog/${name}`}
        aria-label={`Read ${title}`}
        className="group/card border-border bg-card hover:border-foreground/20 focus-visible:outline-ring motion-safe:ease-portfolio flex h-full flex-col overflow-hidden rounded-4xl border shadow-xs hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-[translate,border-color,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
      >
        <div className="from-muted/75 to-card bg-linear-to-b p-2.5">
          <div className="border-border bg-muted relative aspect-3/2 overflow-hidden rounded-xl border shadow-sm">
            <Image
              src={image}
              alt={`Cover for ${title}`}
              fill
              className="motion-safe:ease-portfolio object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/card:scale-[1.025]"
              sizes="(min-width: 768px) 336px, calc(100vw - 3.25rem)"
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col px-3.5 pt-0.5 pb-3.5 sm:px-4 sm:pb-4">
          <ul aria-label="Topics" className="flex flex-wrap gap-1.5">
            {types.map((type) => (
              <li
                key={type}
                className="border-border bg-muted/45 text-muted-foreground rounded-full border px-2.5 py-0.5 text-sm font-medium"
              >
                {type}
              </li>
            ))}
          </ul>

          <p className="text-foreground mt-2 line-clamp-2 text-base leading-relaxed">
            {title}
          </p>

          <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
            <span className="text-muted-foreground flex min-w-0 items-center gap-1.5 text-sm leading-snug">
              <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
              {createdAt}
            </span>

            <span
              aria-hidden="true"
              className="border-border bg-muted text-foreground pointer-events-none grid size-7 shrink-0 place-items-center rounded-lg border opacity-0 group-focus-within/card:opacity-100 group-[:hover]/card:opacity-100 motion-safe:-translate-x-1 motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:group-focus-within/card:translate-x-0 motion-safe:group-[:hover]/card:translate-x-0"
            >
              <ArrowRight className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

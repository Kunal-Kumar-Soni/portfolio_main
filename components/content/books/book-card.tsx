import Image from "next/image";

import type { BookCardPropsType } from "@/types/books";

export const BookCard = ({ item }: { item: BookCardPropsType }) => {
  const { name, author, image, tag } = item;
  const cover = typeof image === "string" ? null : image;

  return (
    <article className="group border-border bg-card flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border shadow-xs">
      <div className="from-muted/45 to-muted/95 relative isolate flex h-44 items-center justify-center bg-linear-to-b p-3.5 sm:h-54 sm:p-4">
        <span
          aria-hidden="true"
          className="border-border/70 bg-card/45 pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-7 border-t"
        />
        <div
          className="bg-card motion-safe:ease-portfolio relative h-full max-w-full overflow-hidden rounded-l-xs rounded-r-md shadow-md shadow-black/25 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5 dark:shadow-black/60"
          style={{ aspectRatio: cover ? cover.width / cover.height : "2 / 3" }}
        >
          <Image
            src={image}
            alt={name}
            placeholder={cover?.blurDataURL ? "blur" : "empty"}
            fill
            className="object-contain"
            sizes="(min-width: 640px) 130px, 104px"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-linear-to-r from-black/25 to-transparent"
          />
        </div>
      </div>

      <div className="border-border flex-1 border-t p-3 sm:px-4 sm:py-3.5">
        <h3 className="text-foreground text-base leading-snug font-semibold tracking-tight sm:text-lg">
          {name}
        </h3>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <p className="text-muted-foreground text-sm leading-snug">{author}</p>
          {tag && (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs leading-snug font-semibold text-amber-800 dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-200">
              {tag}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

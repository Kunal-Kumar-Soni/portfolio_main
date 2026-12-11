import Image from "next/image";

import type { InspirationCardPropsType } from "@/types/inspirations";

export const InspiredbyCard = ({
  item,
}: {
  item: InspirationCardPropsType;
}) => {
  const { name, focus, image, tag } = item;
  const cover = typeof image === "string" ? null : image;

  return (
    <article className="group border-border bg-card flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border shadow-xs sm:grid sm:grid-cols-[9rem_minmax(0,1fr)]">
      <div className="from-muted/80 to-muted/30 flex items-center bg-linear-to-br p-2.5">
        <div className="border-border bg-muted relative aspect-square w-full overflow-hidden rounded-xl border shadow-xs">
          <Image
            src={image}
            alt={name}
            fill
            placeholder={cover?.blurDataURL ? "blur" : "empty"}
            className="motion-safe:ease-portfolio object-cover object-[center_10%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
            sizes="(min-width: 640px) 122px, calc(50vw - 2.875rem)"
          />
        </div>
      </div>

      <div className="border-border flex min-w-0 flex-1 flex-col border-t p-3 sm:justify-center sm:border-t-0 sm:border-l sm:p-4">
        <h3 className="text-foreground text-base leading-snug font-semibold tracking-tight sm:text-lg">
          {name}
        </h3>
        <p className="text-muted-foreground mt-1 text-sm leading-snug">
          {focus}
        </p>
        {tag && (
          <span className="mt-2 self-start rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs leading-snug font-semibold text-amber-800 dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-200">
            {tag}
          </span>
        )}
      </div>
    </article>
  );
};

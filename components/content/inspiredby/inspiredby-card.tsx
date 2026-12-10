import Image from "next/image";

import type { InspirationCardPropsType } from "@/types/inspirations";

export const InspiredbyCard = ({
  item,
}: {
  item: InspirationCardPropsType;
}) => {
  return (
    <div className="group bg-card border-border motion-safe:ease-portfolio relative overflow-hidden rounded-xl border hover:shadow-md motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-0.5">
      {/* Image */}
      <div className="bg-muted relative aspect-2/3 w-full overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          placeholder="blur"
          className="motion-safe:ease-portfolio object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
          sizes="(max-width: 768px) calc(100vw - 2rem), 348px"
        />
      </div>

      {/* Text */}
      <div className="p-4">
        <h3 className="font-hankenGrotesk text-lg font-semibold">
          {item.name}
        </h3>
        <p className="text-muted-foreground mt-1">{item.focus}</p>
      </div>

      {/* Tag */}
      {item.tag && (
        <div className="absolute top-0 right-0 h-20 w-20 overflow-hidden">
          <span className="absolute top-4 -right-8 w-28 rotate-45 bg-red-600 text-center text-[11px] font-semibold text-white">
            {item.tag}
          </span>
        </div>
      )}
    </div>
  );
};

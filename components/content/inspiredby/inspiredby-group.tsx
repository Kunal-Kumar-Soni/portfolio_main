import Reveal from "@/components/common/Revel";
import type { InspirationGroupPropsType } from "@/types/inspirations";

import { InspiredbyCard } from "./inspiredby-card";

export const InspiredbyGroup = ({ title, data }: InspirationGroupPropsType) => {
  return (
    <section aria-label={title} className="mt-12">
      <Reveal variant="content" className="mb-5">
        <h2 className="font-hankenGrotesk text-2xl font-semibold">{title}</h2>
      </Reveal>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4">
        {data.map((item) => (
          <li
            key={item.id}
            className="grid min-w-0 sm:even:[--enter-delay:55ms]"
          >
            <Reveal variant="content" className="grid">
              <InspiredbyCard item={item} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
};

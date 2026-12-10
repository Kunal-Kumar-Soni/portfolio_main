import Reveal from "@/components/common/Revel";
import type { BookCardPropsType, BookGroupPropsType } from "@/types/books";

import { BookCard } from "./book-card";

export const BookGroup = ({ title, data }: BookGroupPropsType) => {
  return (
    <div className="mt-12">
      <Reveal variant="content" className="mb-6 flex items-center gap-4">
        <h2 className="font-hankenGrotesk text-2xl font-semibold">{title}</h2>
      </Reveal>

      <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 md:gap-y-20">
        {data.map((item: BookCardPropsType) => (
          <Reveal
            key={item.id}
            variant="content"
            className="grid md:even:[--enter-delay:55ms]"
          >
            <BookCard item={item} />
          </Reveal>
        ))}
      </div>
    </div>
  );
};

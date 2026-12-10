import { BsCalendar3 } from "react-icons/bs";
import { FaArrowRightLong } from "react-icons/fa6";

import Image from "next/image";
import Link from "next/link";

import { blogCardInfoType } from "@/data/blog-card-info";

export default function BlogCard({
  name,
  title,
  createdAt,
  description,
  image,
  types,
}: blogCardInfoType) {
  return (
    <div className="group bg-card border-border motion-safe:ease-portfolio gap-6 rounded-xl border hover:shadow-md motion-safe:transition-transform motion-safe:duration-180 motion-safe:hover:-translate-y-0.5">
      {/* Image */}
      <Link
        href={`/blog/${name}`}
        className="relative block aspect-16/10 w-full cursor-pointer overflow-hidden rounded-t-xl"
      >
        <Image
          src={image}
          alt={name}
          fill
          className="motion-safe:ease-portfolio object-cover motion-safe:transition-transform motion-safe:duration-250 motion-safe:group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 355px"
        />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="flex gap-3">
          {types.map((type) => (
            <span
              key={type}
              className="bg-primary/10 text-primary rounded-sm px-2 py-0.5 text-[12px] font-semibold"
            >
              {type}
            </span>
          ))}
        </div>

        <p className="font-hankenGrotesk mt-4 text-lg leading-relaxed font-semibold tracking-wider">
          {title}
        </p>
        <p className="text-muted-foreground mt-4 line-clamp-3 leading-relaxed tracking-wide">
          {description}
        </p>

        {/* Date and button*/}
        <div className="text-muted-foreground mt-6 flex justify-between">
          <div className="flex items-center justify-center gap-2">
            <BsCalendar3 size={16} />
            <p className="tracking-tight">{createdAt}</p>
          </div>

          <Link
            href={`/blog/${name}`}
            className="hover:text-primary inline-flex cursor-pointer items-center gap-2 font-medium hover:underline"
          >
            Read more
            <FaArrowRightLong size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

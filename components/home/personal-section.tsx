import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { BooksInfo } from "@/data/books-info";
import { inspiredbyInfo } from "@/data/inspiredby-info";

const personalLinks = [
  {
    href: "/books",
    title: "Books",
    description: "Reads that shaped my thinking.",
    previews: Object.values(BooksInfo).flat().slice(0, 2),
  },
  {
    href: "/inspiredby",
    title: "Inspired By",
    description: "People who guide my journey.",
    previews: Object.values(inspiredbyInfo).flat().slice(0, 2),
  },
];

export default function PersonalSection() {
  return (
    <section
      aria-labelledby="personal-heading"
      className="mx-auto mt-8 max-w-3xl px-4"
    >
      <Separator className="mb-6" />
      <h2 id="personal-heading" className="mb-6 text-3xl font-bold">
        Personal
      </h2>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
        {personalLinks.map(({ href, title, description, previews }) => (
          <Link
            key={href}
            href={href}
            className="group/card border-border bg-card hover:border-foreground/20 focus-visible:outline-ring motion-safe:ease-portfolio grid min-h-32 grid-cols-[minmax(0,1fr)_7.25rem] overflow-hidden rounded-2xl border shadow-xs hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-[translate,border-color,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 sm:grid-cols-[minmax(0,1fr)_8rem]"
          >
            <div className="flex min-w-0 flex-col justify-center px-3.5 py-4 sm:px-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h3 className="text-foreground text-lg leading-snug font-semibold tracking-tight sm:text-xl">
                  {title}
                </h3>
                <ArrowUpRight
                  aria-hidden="true"
                  className="text-muted-foreground group-[:hover]/card:text-foreground size-4 shrink-0 motion-safe:transition-[color,translate] motion-safe:duration-150 motion-safe:group-[:hover]/card:translate-x-0.5 motion-safe:group-[:hover]/card:-translate-y-0.5"
                />
              </div>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed sm:text-base">
                {description}
              </p>
            </div>

            <div
              aria-hidden="true"
              className="border-border from-muted/80 to-muted/20 flex items-center justify-center border-l bg-linear-to-br"
            >
              {previews.map(({ name, image }) => (
                <div
                  key={name}
                  className="border-border bg-card relative h-19 w-12 shrink-0 overflow-hidden rounded-md border shadow-sm first:-translate-y-1 first:rotate-[-9deg] last:-ml-3 last:translate-y-1 last:rotate-[9deg] motion-safe:transition-[rotate,translate] motion-safe:duration-200 motion-safe:group-[:hover]/card:first:-translate-y-2 motion-safe:group-[:hover]/card:first:-rotate-12 motion-safe:group-[:hover]/card:last:rotate-12"
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

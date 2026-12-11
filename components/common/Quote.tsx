"use client";

import { useEffect, useState } from "react";

import { QuotesData } from "@/data/quotes-info";

import { Separator } from "../ui/separator";

const Quote = () => {
  const [quoteInfo, setQuoteInfo] = useState(QuotesData[0]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * QuotesData.length);
    setQuoteInfo(QuotesData[randomIndex]);
  }, []);

  return (
    <section
      aria-labelledby="quote-heading"
      className="font-hankenGrotesk mx-auto max-w-3xl px-4"
    >
      <Separator className="mb-6" />

      <h2 id="quote-heading" className="mb-6 text-3xl font-bold">
        Quote
      </h2>

      <figure className="border-border from-muted/80 via-card to-card before:border-border/70 relative grid min-h-40 justify-items-center gap-2.5 rounded-3xl border bg-linear-to-br px-5 py-4 text-center shadow-xs before:pointer-events-none before:absolute before:inset-2 before:rounded-2xl before:border sm:gap-3 sm:px-10 sm:py-5">
        <div aria-hidden="true" className="flex h-8 items-center gap-3">
          <span className="to-muted-foreground/40 h-px w-7 bg-linear-to-r from-transparent sm:w-10" />
          <span className="text-muted-foreground/75 translate-y-2 font-serif text-6xl leading-none">
            “
          </span>
          <span className="from-muted-foreground/40 h-px w-7 bg-linear-to-r to-transparent sm:w-10" />
        </div>

        <blockquote className="text-foreground max-w-[36rem] font-serif text-[1.375rem] leading-snug text-balance italic sm:text-[1.875rem]">
          <p>{quoteInfo.quote}</p>
        </blockquote>

        <figcaption className="text-muted-foreground mt-1 text-base leading-snug font-semibold">
          {quoteInfo.author}
        </figcaption>
      </figure>
    </section>
  );
};

export default Quote;

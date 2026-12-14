import Link from "next/link";

import { ArrowLeft, ArrowRight } from "lucide-react";

import Container from "@/components/common/Container";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "404 · Page not found | Kunal Kumar Soni",
  description:
    "This page could not be found. Return to Kunal Kumar Soni’s portfolio or explore his work.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container>
      <main
        data-scroll-top-boundary
        className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-4 py-10 text-center"
      >
        <div
          aria-hidden="true"
          data-content-enter="media"
          className="@container aspect-7/3 w-full max-w-140 bg-[url('/orbit.svg')] bg-contain bg-center bg-no-repeat select-none"
        >
          <div className="from-foreground to-foreground/65 flex h-full items-center justify-between bg-linear-to-b bg-clip-text px-[8%] text-[36cqw] leading-none font-extrabold text-transparent">
            <span>4</span>
            <span>4</span>
          </div>
        </div>

        <div data-content-enter="body" className="mt-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="sr-only">404 — </span>Page not found
          </h1>
          <p className="text-muted-foreground mt-2 text-base text-balance sm:text-lg">
            Looks like this page drifted out of orbit.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm sm:gap-3 sm:text-base">
            <Button
              asChild
              size="lg"
              className="group h-11 rounded-xl max-sm:has-[>svg]:px-3"
            >
              <Link href="/">
                <ArrowLeft
                  aria-hidden="true"
                  className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5"
                />
                Back home
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group h-11 rounded-xl max-sm:has-[>svg]:px-3"
            >
              <Link href="/work">
                View work
                <ArrowRight
                  aria-hidden="true"
                  className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </Container>
  );
}

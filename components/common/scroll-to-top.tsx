"use client";

import { useEffect, useRef, useState } from "react";

import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Appearance = "hidden" | "faded" | "emphasized";

export default function ScrollToTop() {
  const button = useRef<HTMLButtonElement>(null);
  const [appearance, setAppearance] = useState<Appearance>("hidden");

  useEffect(() => {
    const intro = button.current
      ?.closest("[data-page-content]")
      ?.querySelector("[data-scroll-top-boundary]");
    if (!intro || !("IntersectionObserver" in window)) return;

    let currentAppearance: Appearance | undefined;
    let previousScrollY = Math.max(0, window.scrollY);

    const updateAppearance = (nextAppearance: Appearance) => {
      if (nextAppearance === currentAppearance) return;
      currentAppearance = nextAppearance;
      setAppearance(nextAppearance);
    };

    const observer = new IntersectionObserver(([entry]) => {
      const isBelowIntro =
        !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
      updateAppearance(isBelowIntro ? "faded" : "hidden");
    });

    const handleScroll = () => {
      const scrollY = Math.max(0, window.scrollY);
      const delta = scrollY - previousScrollY;
      previousScrollY = scrollY;
      if (!currentAppearance || currentAppearance === "hidden" || delta === 0)
        return;

      updateAppearance(delta < 0 ? "emphasized" : "faded");
    };

    observer.observe(intro);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollToTop() {
    const shouldReduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const heading = button.current
      ?.closest("[data-page-content]")
      ?.querySelector("h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <Button
      ref={button}
      variant="outline"
      size="icon"
      type="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      hidden={appearance === "hidden"}
      className={cn(
        "text-foreground dark:bg-card dark:hover:bg-accent fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 cursor-pointer rounded-sm border-current shadow-none hover:opacity-100 focus-visible:border-current focus-visible:opacity-100 sm:right-6 sm:bottom-6 dark:border-current",
        appearance === "emphasized" ? "opacity-100" : "opacity-55",
        appearance === "hidden" && "hidden",
      )}
    >
      <ArrowUp aria-hidden="true" className="size-4" />
    </Button>
  );
}

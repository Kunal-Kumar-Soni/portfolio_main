"use client";

import { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: "content";
}

let revealObserver: IntersectionObserver | undefined;

const Reveal = ({ children, className, variant }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = (revealObserver ??= new IntersectionObserver(
      (entries, observer) => {
        for (const { isIntersecting, target } of entries) {
          // Initial and visible share the entrance so hydration does not replay it.
          (target as HTMLDivElement).dataset.reveal = isIntersecting
            ? "visible"
            : "pending";
          if (isIntersecting) observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px 48px" },
    ));

    observer.observe(element);
    return () => observer.unobserve(element);
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      data-reveal="initial"
      data-reveal-variant={variant}
    >
      {children}
    </div>
  );
};

export default Reveal;

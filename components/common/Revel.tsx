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
          if (!isIntersecting) continue;
          (target as HTMLDivElement).dataset.revealed = "true";
          observer.unobserve(target);
        }
      },
    ));

    observer.observe(element);
    return () => observer.unobserve(element);
  }, []);

  return (
    <div ref={ref} className={className} data-reveal-variant={variant}>
      {children}
    </div>
  );
};

export default Reveal;

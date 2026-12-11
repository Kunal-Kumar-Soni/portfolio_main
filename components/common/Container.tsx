import React from "react";

import { cn } from "@/lib/utils";

import ScrollToTop from "./scroll-to-top";

const Container = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      data-page-content
      className={cn(
        `fill-mode-both font-hankenGrotesk text-foreground w-full pt-5 pb-10 ${className}`,
      )}
      {...props}
    >
      {children}
      <ScrollToTop />
    </div>
  );
};

export default Container;

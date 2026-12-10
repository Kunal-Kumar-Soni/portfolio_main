"use client";

import { useCallback, useEffect } from "react";

import { useTheme } from "next-themes";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const handleMode = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        handleMode();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleMode]);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            type="button"
            size="icon-sm"
            aria-label="Toggle color theme"
            aria-keyshortcuts="Control+D"
            className="border-border bg-muted/45 text-muted-foreground hover:border-foreground/20 hover:bg-accent hover:text-accent-foreground cursor-pointer rounded-xl border motion-safe:active:scale-95 sm:size-9"
            onClick={handleMode}
          >
            <Sun
              aria-hidden="true"
              className="hidden size-4 dark:block"
              strokeWidth={1.8}
            />
            <Moon
              aria-hidden="true"
              className="size-4 dark:hidden"
              strokeWidth={1.8}
            />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="py-2">
          Toggle theme{" "}
          <span className="bg-background/20 rounded px-1.5 py-0.5 text-[12px] font-medium">
            Ctrl
          </span>{" "}
          <span className="bg-background/20 rounded px-1.5 py-0.5 text-[12px] font-medium">
            D
          </span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

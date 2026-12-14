"use client";

import { useEffect, useState } from "react";

import { usePathname, useRouter } from "next/navigation";

import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { COMMAND_DATA } from "@/data/command-data";

export function CommandCenter() {
  const [open, setOpen] = useState<boolean>(false);
  const router = useRouter();
  const pathName = usePathname();

  const handleSelect = (path: string) => {
    if (path !== pathName) {
      router.push(path);
    }
    setOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <Button
        variant="ghost"
        size="icon-sm"
        type="button"
        aria-label="Search portfolio"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Control+K"
        onClick={() => setOpen(true)}
        className="border-border bg-muted/45 text-muted-foreground hover:border-foreground/20 hover:bg-accent hover:text-accent-foreground cursor-pointer gap-1.5 rounded-xl border motion-safe:active:scale-95 sm:h-9 sm:w-auto sm:px-2.5"
      >
        <Search aria-hidden="true" className="size-4" strokeWidth={1.8} />
        <kbd
          aria-hidden="true"
          className="border-border/90 bg-background font-bricolage hidden rounded-md border px-1 py-0.5 text-[10px] leading-none font-medium whitespace-nowrap sm:inline-block"
        >
          Ctrl K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList className="no-scrollbar">
            <CommandEmpty>No results found.</CommandEmpty>
            {COMMAND_DATA.map((group, i) => (
              <div key={group.heading}>
                <CommandGroup heading={group.heading}>
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <CommandItem
                        key={item.label}
                        onSelect={() => {
                          handleSelect(item.path);
                        }}
                        className="cursor-pointer"
                      >
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </CommandItem>
                    );
                  })}
                </CommandGroup>

                {i !== COMMAND_DATA.length - 1 && <CommandSeparator />}
              </div>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { BriefcaseBusiness, FileText, House, NotebookPen } from "lucide-react";

import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home", icon: House },
  {
    href: "/work",
    label: "Work",
    icon: BriefcaseBusiness,
    section: "/projects",
  },
  { href: "/blog", label: "Blog", icon: NotebookPen },
  { href: "/resume", label: "Resume", icon: FileText },
];

export default function NavbarLinks() {
  const pathname = usePathname();

  return (
    <ul className="bg-muted/50 flex items-center gap-px rounded-xl p-0.5 sm:gap-1 sm:p-1">
      {links.map(({ href, label, icon: Icon, section }) => {
        const isCurrentPage = pathname === href;
        const isCurrentSection =
          (href !== "/" && pathname.startsWith(`${href}/`)) ||
          (section && pathname.startsWith(`${section}/`));
        const current = isCurrentPage
          ? "page"
          : isCurrentSection
            ? "location"
            : undefined;

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={current}
              className={cn(
                "focus-visible:outline-ring flex min-h-8 items-center justify-center gap-1.5 rounded-lg px-1.5 text-xs font-semibold whitespace-nowrap focus-visible:outline-2 motion-safe:transition-colors motion-safe:duration-150 max-[359px]:px-1 sm:px-3 sm:text-sm",
                current
                  ? "bg-background text-foreground ring-border dark:bg-accent shadow-xs ring-1 ring-inset"
                  : "text-muted-foreground hover:bg-background hover:text-foreground",
              )}
            >
              <Icon aria-hidden="true" className="hidden size-3.5 sm:block" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

import Image from "next/image";
import Link from "next/link";

import { ModeToggle } from "../ui/mode-toggle";
import { CommandCenter } from "./CommnadCenter";
import NavbarLinks from "./NavbarLinks";

const Navbar = () => {
  return (
    <header className="pointer-events-none sticky top-0 z-40 mx-auto w-full max-w-3xl px-2 pt-2.5 pb-1 sm:px-4 sm:pt-3">
      <nav
        aria-label="Main navigation"
        className="bg-background border-border pointer-events-auto flex items-center justify-between gap-1 rounded-2xl border p-1.5 shadow-[0_8px_28px_-16px_rgba(0,0,0,0.38)] max-[359px]:px-1 sm:gap-4 sm:px-2.5 dark:shadow-black/65"
      >
        <Link
          href="/"
          aria-label="Kunal Kumar Soni, home"
          className="ring-border focus-visible:outline-ring block shrink-0 rounded-full ring-1 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Image
            src="/logo/logo.jpg"
            alt=""
            width={36}
            height={36}
            sizes="(min-width: 640px) 36px, 32px"
            className="size-8 rounded-full object-cover sm:size-9"
          />
        </Link>

        <NavbarLinks />

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
          <CommandCenter />
          <ModeToggle />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

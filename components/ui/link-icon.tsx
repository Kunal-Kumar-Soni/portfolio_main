"use client";

import { BsTwitterX } from "react-icons/bs";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";

import Link from "next/link";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const LinksIcon = () => {
  const LinksInfo = [
    {
      icon: FaGithub,
      link: "https://github.com/Kunal-Kumar-Soni",
      label: "GitHub",
    },
    {
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/kunal-kumar-soni",
      label: "LinkedIn",
    },
    { icon: BsTwitterX, link: "https://x.com/kunalcodes_", label: "X" },
    { icon: IoMail, link: "mailto:kunalcodes24@gmail.com", label: "Email" },
  ];

  return (
    <TooltipProvider>
      <div className="flex gap-3 sm:gap-4">
        {LinksInfo.map((linkInfo) => {
          const { icon: Icon, label, link } = linkInfo;

          return (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <Link
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group text-muted-foreground hover:text-foreground flex items-center justify-center transition-[color,scale] duration-150 motion-safe:hover:scale-105 motion-safe:active:scale-95"
                >
                  <Icon className="size-5.5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:rotate-6 sm:size-6" />
                </Link>
              </TooltipTrigger>

              <TooltipContent>
                <p className="text-xs">{label}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
};

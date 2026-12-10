import Image from "next/image";
import Link from "next/link";

import { skillsIconInfo } from "@/data/skills-icon-info";

const TechBadge = ({ tech }: { tech: string }) => {
  const techInfo = skillsIconInfo.find((icon) => icon.name === tech);

  if (!techInfo) return null;
  const { label, link, color, icon: Icon, image } = techInfo;

  return (
    <Link
      href={link}
      rel="noopener noreferrer"
      target="_blank"
      className="border-border bg-card text-foreground hover:border-foreground/25 hover:bg-accent focus-visible:ring-ring focus-visible:ring-offset-background inline-flex h-7 items-center gap-1.5 rounded-lg border p-0.5 pr-2 align-middle text-[0.8125rem] leading-none font-semibold whitespace-nowrap shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-offset-1 motion-safe:transition-[background-color,border-color] motion-safe:duration-150"
    >
      {(image || Icon) && (
        <span
          aria-hidden="true"
          className="bg-muted grid size-5 shrink-0 place-items-center rounded-[5px]"
          style={{
            color: color
              ? `color-mix(in srgb, ${color} 80%, var(--foreground))`
              : undefined,
          }}
        >
          {image ? (
            <Image
              src={image}
              alt=""
              width={13}
              height={13}
              className="object-contain"
            />
          ) : (
            Icon && <Icon className="size-3.5" />
          )}
        </span>
      )}
      <span>{label}</span>
    </Link>
  );
};

export default TechBadge;

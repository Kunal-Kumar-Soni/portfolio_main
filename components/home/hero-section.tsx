import { BsFillFileTextFill, BsPatchCheckFill } from "react-icons/bs";
import { IoIosSend } from "react-icons/io";

import Image from "next/image";
import Link from "next/link";

import { Braces, CreditCard, ShieldCheck, Workflow } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import TechBadge from "@/components/ui/tech-badge";

import { Button } from "../ui/button";
import { LinksIcon } from "../ui/link-icon";

const practicalExperience = [
  { icon: Braces, label: "REST API development" },
  { icon: ShieldCheck, label: "Authentication integration" },
  { icon: CreditCard, label: "Payment integration" },
  { icon: Workflow, label: "GitHub Actions CI/CD" },
];

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-3xl space-y-6 px-4">
      <div className="w-full">
        {/* Cover */}
        <div
          data-hero-enter="banner"
          className="relative h-40 overflow-hidden rounded-3xl sm:h-60"
        >
          <picture className="relative block size-full">
            <source
              media="(prefers-reduced-motion: reduce)"
              srcSet="/logo/sonic-cover-still.webp"
            />
            <Image
              src="/logo/sonic-cover.webp"
              alt=""
              fill
              unoptimized
              loading="eager"
              className="object-cover"
            />
          </picture>

          {/* Subtle overlay */}
          <div className="pointer-events-none absolute inset-0 bg-black/5" />
        </div>

        {/* Bottom content */}
        <div className="relative">
          {/* Profile */}
          <div
            data-hero-enter="avatar"
            className="absolute -top-15 left-5 sm:left-8 md:-top-18 lg:-top-20"
          >
            <div className="border-background bg-background rounded-full border-2 shadow-lg">
              <Image
                priority
                src="/logo/logo.jpg"
                alt="Kunal Kumar Soni"
                width={128}
                height={128}
                sizes="(min-width: 1024px) 128px, (min-width: 768px) 120px, 96px"
                className="size-24 rounded-full object-cover md:size-30 lg:size-32"
              />
            </div>
          </div>

          {/* Name + Title */}
          <div className="flex justify-between pt-16">
            <div data-hero-enter="heading">
              <h1 className="flex items-center gap-2 text-xl font-semibold sm:text-2xl">
                Kunal Kumar Soni
                <BsPatchCheckFill size={20} className="text-sky-400" />
              </h1>

              <p className="text-muted-foreground mt-0.5 text-sm sm:text-base">
                Full Stack Developer
              </p>
            </div>

            {/* Social Links */}
            <div data-hero-enter="socials">
              <LinksIcon />
            </div>
          </div>

          {/* Buttons */}
          <div data-hero-enter="actions" className="mt-4 flex gap-4">
            {/* Resume Button */}
            <Button asChild className="group cursor-pointer">
              <Link href="/resume">
                <BsFillFileTextFill className="text-base motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-rotate-20" />
                <span className="ml-2">Resume / CV</span>
              </Link>
            </Button>

            {/* Contact Button */}
            <Button
              variant="secondary"
              asChild
              className="group cursor-pointer"
            >
              <Link href="/contact">
                <span className="mr-2">Get in touch</span>
                <IoIosSend className="text-base motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:rotate-45" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Separator */}
      <Separator data-hero-enter="divider" />

      {/* Description */}
      <div
        data-hero-enter="bio"
        className="border-border bg-card grid overflow-hidden rounded-2xl border shadow-xs md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"
      >
        <p className="text-muted-foreground px-4 py-4 text-base leading-8 text-pretty sm:px-5 sm:text-[1.0625rem] md:self-center md:py-5">
          <strong className="text-foreground font-semibold md:block md:max-w-sm md:text-2xl md:leading-snug md:tracking-tight md:text-balance">
            I build and deploy{" "}
            <span className="md:whitespace-nowrap">
              full-stack web applications
            </span>
          </strong>{" "}
          <span className="md:sr-only">using</span>{" "}
          <span className="md:border-border md:mt-3.5 md:flex md:flex-wrap md:items-center md:gap-1 md:border-t md:pt-3.5 md:[&_a]:gap-0.75 md:[&_a]:pr-1">
            <span className="whitespace-nowrap">
              <TechBadge tech="nodejs" />
              <span className="md:sr-only">,</span>
            </span>{" "}
            <span className="whitespace-nowrap">
              <TechBadge tech="express" />
              <span className="md:sr-only">,</span>
            </span>{" "}
            <span className="whitespace-nowrap">
              <TechBadge tech="mongodb" />
              <span className="md:sr-only">,</span>
            </span>{" "}
            <span className="whitespace-nowrap">
              <TechBadge tech="react" />
              <span className="md:sr-only">,</span>
            </span>{" "}
            <span className="md:sr-only">and</span>{" "}
            <span className="whitespace-nowrap">
              <TechBadge tech="aws" />
              <span className="md:sr-only">.</span>
            </span>
          </span>
        </p>
        <section
          aria-labelledby="practical-experience-heading"
          className="border-border bg-muted/40 border-t px-4 py-4 sm:px-5 md:border-t-0 md:border-l md:py-5"
        >
          <ul className="mt-2.5 space-y-1.5">
            {practicalExperience.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="text-foreground/85 flex items-center gap-2.5 text-sm leading-snug sm:text-[0.9375rem]"
              >
                <span className="border-border bg-background text-muted-foreground grid size-6 shrink-0 place-items-center rounded-md border">
                  <Icon aria-hidden="true" className="size-3.5" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

import Link from "next/link";

import { ArrowRight } from "lucide-react";

import ExperienceList from "@/components/common/ExperienceList";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { experienceInfo } from "@/data/experience-info";

const recentExperience = experienceInfo.slice(0, 2);

export default function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="mx-auto mt-8 max-w-3xl px-4"
    >
      <Separator className="mb-6" />
      <h2 id="experience-heading" className="mb-5 text-3xl font-bold">
        Experience
      </h2>

      <ExperienceList experiences={recentExperience} expandable />

      <div className="mt-6 flex justify-center">
        <Button variant="secondary" asChild>
          <Link href="/work" className="text-base">
            Show all experiences <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

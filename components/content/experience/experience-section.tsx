import ExperienceList from "@/components/common/ExperienceList";
import Reveal from "@/components/common/Revel";
import { Separator } from "@/components/ui/separator";
import { experienceInfo } from "@/data/experience-info";

const ExperienceSection = () => {
  return (
    <section
      aria-labelledby="work-experience-heading"
      className="mx-auto max-w-3xl px-4"
    >
      <Reveal variant="content">
        <div data-scroll-top-boundary className="mb-10">
          <h1
            id="work-experience-heading"
            className="font-hankenGrotesk text-center text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            Work Experience
          </h1>
          <p className="text-muted-foreground mt-4 text-center text-lg">
            Professional experience building scalable and user-focused web
            applications.
          </p>
        </div>
      </Reveal>

      <Separator className="my-10" />

      <ExperienceList experiences={experienceInfo} />
    </section>
  );
};

export default ExperienceSection;

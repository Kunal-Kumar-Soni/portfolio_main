import { Separator } from "@/components/ui/separator";
import { projectsCardInfo } from "@/data/projects-cards-info";

import ProjectCard from "./project-card";

export default function ProjectSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto mt-6 max-w-3xl px-4"
    >
      <Separator className="mb-6" />
      <h2 id="projects-heading" className="mb-6 text-3xl font-bold">
        Projects
      </h2>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        {projectsCardInfo.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}

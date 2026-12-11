import { CiGlobe } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { MdArrowBackIosNew } from "react-icons/md";

import Image from "next/image";
import Link from "next/link";

import Reveal from "@/components/common/Revel";
import { projectInfos } from "@/data/projects-info";

import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";
import { ProjectOverview } from "./project-overview";

const ProjectDetails = ({ slug }: { slug: string }) => {
  const projectData = projectInfos.find((data) => data.name === slug);

  if (!slug || !projectData) return null;
  const overviewKeys = Object.keys(projectData?.overview);

  return (
    <div className="mx-auto max-w-3xl px-4">
      {/* back to home button */}
      <Button variant="outline" className="group mb-6 cursor-pointer" asChild>
        <Link href={"/"}>
          <MdArrowBackIosNew className="motion-safe:ease-portfolio motion-safe:transition-transform motion-safe:duration-180 motion-safe:group-hover:-translate-x-1" />{" "}
          Back to Home
        </Link>
      </Button>

      <div data-scroll-top-boundary className="space-y-5">
        {/* Image section */}
        <div
          data-content-enter="media"
          className="relative aspect-video rounded-md shadow-md"
        >
          <Image
            alt={projectData.name}
            fill
            placeholder="blur"
            src={projectData.image}
            className="rounded-md object-cover"
            sizes="(max-width: 768px) calc(100vw - 2rem), 736px"
          />
        </div>
        {/* Content Section */}
        <div data-content-enter="body" className="mt-10 space-y-5">
          <h1 className="font-hankenGrotesk text-4xl font-bold md:text-5xl">
            {projectData.title}
          </h1>
          <p className="text-muted-foreground text-lg">
            {projectData.description}
          </p>
        </div>

        {/* Project Meta */}
        <Reveal
          variant="content"
          className="grid grid-cols-2 gap-5 md:grid-cols-4"
        >
          {Object.entries(projectData.projectMeta).map(([key, value]) => (
            <div
              key={key}
              className="bg-card motion-safe:ease-portfolio rounded-xl border p-4 hover:shadow-sm motion-safe:transition-transform motion-safe:duration-180 motion-safe:hover:-translate-y-0.5"
            >
              <p className="text-muted-foreground text-[11px] tracking-widest uppercase">
                {key}
              </p>
              <p className="font-hankenGrotesk mt-1 text-base font-semibold">
                {value}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Social Links */}
        <Reveal variant="content" className="flex gap-3">
          <Button asChild>
            <Link
              href={projectData.socialLinks.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CiGlobe size={16} />
              Live Demo
            </Link>
          </Button>

          <Button variant={"secondary"} asChild>
            <Link
              href={projectData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={16} />
              Source Code
            </Link>
          </Button>
        </Reveal>
      </div>

      <Separator className="my-10" />

      <Reveal variant="content" className="mb-10">
        <h1 className="font-hankenGrotesk text-3xl font-bold md:text-4xl">
          {projectData?.bio}
        </h1>
      </Reveal>

      <div className="space-y-10">
        {/* Overview Section*/}
        {overviewKeys.map((key) => (
          <Reveal key={key} variant="content">
            <ProjectOverview title={key} data={projectData?.overview[key]} />
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetails;

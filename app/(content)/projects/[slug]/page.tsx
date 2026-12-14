import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Container from "@/components/common/Container";
import ProjectDetails from "@/components/content/projects/project-details";
import { projectInfos } from "@/data/projects-info";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectInfos.find((p) => p.name === slug);

  if (!project) notFound();

  return pageMetadata({ ...project, path: `/projects/${slug}` });
}

export const generateStaticParams = () => {
  return projectInfos.map((project) => ({ slug: project.name }));
};

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const data = (await params).slug;

  return (
    <Container>
      <ProjectDetails slug={data} />
    </Container>
  );
};

export default page;

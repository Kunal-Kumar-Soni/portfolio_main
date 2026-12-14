import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Container from "@/components/common/Container";
import BlogDetails from "@/components/content/blog/blog-details";
import { blogsInfo } from "@/data/blog-info";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogsInfo.find((b) => b.name === slug);

  if (!blog) notFound();

  return pageMetadata({ ...blog, path: `/blog/${slug}`, type: "article" });
}

export const generateStaticParams = () => {
  return blogsInfo.map((blog) => ({ slug: blog.name }));
};

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const data = (await params).slug;

  return (
    <Container>
      <BlogDetails slug={data} />
    </Container>
  );
};

export default page;

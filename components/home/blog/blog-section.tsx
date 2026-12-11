import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { blogCardInfo } from "@/data/blog-card-info";

import BlogCard from "./blog-card";

const recentPosts = blogCardInfo.slice(0, 2);

export default function BlogSection() {
  return (
    <section
      aria-labelledby="home-blog-heading"
      className="mx-auto mt-6 max-w-3xl px-4"
    >
      <Separator className="mb-6" />
      <h2 id="home-blog-heading" className="mb-6 text-3xl font-bold">
        Blog
      </h2>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        {recentPosts.map((blog) => (
          <BlogCard key={blog.id} {...blog} />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Button variant="secondary" asChild>
          <Link href="/blog">
            Show all blogs <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

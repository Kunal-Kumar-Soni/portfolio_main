import Container from "@/components/common/Container";
import Blog from "@/components/content/blog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Blog",
  description:
    "Read Kunal Kumar Soni’s personal stories about coding, gaming, and learning new developer tools through hands-on projects.",
});

const page = () => {
  return (
    <Container>
      <Blog />
    </Container>
  );
};

export default page;

import Container from "@/components/common/Container";
import Work from "@/components/content/experience/experience-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/work",
  title: "Work Experience",
  description:
    "Explore Kunal Kumar Soni’s frontend development experience, from internships to freelance work building responsive applications with React and Next.js.",
});

const page = () => {
  return (
    <Container>
      <Work />
    </Container>
  );
};

export default page;

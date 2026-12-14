import Container from "@/components/common/Container";
import ResumeSection from "@/components/content/resume-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/resume",
  title: "Resume",
  description:
    "View Kunal Kumar Soni’s resume online for a summary of his technical skills, development experience, and full-stack projects.",
});

const page = () => {
  return (
    <Container>
      <ResumeSection />
    </Container>
  );
};

export default page;

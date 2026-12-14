import Container from "@/components/common/Container";
import InspirationSection from "@/components/content/inspiredby/inspiredby-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/inspiredby",
  title: "Inspired By",
  description:
    "Meet the people and fictional characters who inspire Kunal Kumar Soni, from Cristiano Ronaldo and David Goggins to Goku.",
});

const page = () => {
  return (
    <Container>
      <InspirationSection />
    </Container>
  );
};

export default page;

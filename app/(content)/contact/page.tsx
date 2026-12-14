import Container from "@/components/common/Container";
import ContactForm from "@/components/content/contact-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "Get in touch with Kunal Kumar Soni about a web development project, a collaboration, or a job opportunity.",
});

const page = () => {
  return (
    <Container>
      <ContactForm />
    </Container>
  );
};

export default page;

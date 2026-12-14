import Container from "@/components/common/Container";
import BooksSection from "@/components/content/books/book-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/books",
  title: "Books",
  description:
    "Browse Kunal Kumar Soni’s reading list and favorite books on habits, human behavior, and personal growth.",
});

const page = () => {
  return (
    <Container>
      <BooksSection />
    </Container>
  );
};

export default page;

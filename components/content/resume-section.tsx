import { Separator } from "../ui/separator";

const resumeDriveUrl =
  "https://drive.google.com/file/d/1zyaEXZu0_kclSSIwyCvwejhOGd_RMt1R";

const ResumeSection = () => {
  return (
    <section className="mx-auto max-w-3xl px-4">
      <div
        data-scroll-top-boundary
        data-content-enter="heading"
        className="mb-10"
      >
        <h1 className="font-hankenGrotesk text-center text-4xl font-semibold tracking-tight sm:text-5xl">
          Resume
        </h1>
        <p className="text-muted-foreground mt-4 text-center text-lg">
          View my resume to explore my skills, experience, and projects.
        </p>
      </div>
      <Separator className="my-10" />

      {/* Resume PDF */}
      <div
        data-content-enter="media"
        className="border-border bg-card overflow-hidden rounded-2xl border shadow-md shadow-black/5 dark:shadow-black/25"
      >
        <iframe
          src={`${resumeDriveUrl}/preview`}
          title="Kunal Kumar Soni's resume PDF"
          className="block aspect-210/297 min-h-104 w-full sm:aspect-auto sm:h-[clamp(32rem,75svh,48rem)]"
          allowFullScreen
        />
      </div>
    </section>
  );
};

export default ResumeSection;

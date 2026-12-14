import { skillsIcon } from "@/components/ui/skills-icon";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";

import { Separator } from "../ui/separator";

const keycap = cn(
  "grid aspect-square place-items-center rounded-[22%] [&>*]:size-3/5",
  "from-card to-muted/25 ring-border/70 bg-linear-to-b ring-1 dark:from-[#323236] dark:to-[#232326] dark:ring-0",
  "shadow-[inset_0_1px_1px_#ffffff29,0_3px_var(--key-edge),0_3px_0_1px_var(--key-shadow),0_5px_5px_-2px_var(--key-shadow)]",
  "focus-visible:outline-foreground focus-visible:outline-2 focus-visible:outline-offset-2",
  "motion-safe:ease-portfolio motion-safe:transition-[translate,box-shadow] motion-safe:duration-150",
  "motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5",
  "motion-safe:active:translate-y-[3px] motion-safe:active:shadow-[0_0_0_1px_var(--key-shadow)] motion-safe:active:duration-75",
);

const SkillSection = () => {
  return (
    <section
      id="skills"
      aria-labelledby="stack-heading"
      className="@container mx-auto mt-8 max-w-3xl scroll-mt-24 px-4"
    >
      <Separator className="mb-6" />
      <h2 id="stack-heading" className="font-bricolage mb-6 text-3xl font-bold">
        Stack
      </h2>
      <div
        className={cn(
          "grid grid-cols-6 gap-x-1.5 gap-y-2.25 rounded-4xl border p-2.5 pb-3.25 [&>div]:contents",
          "@md:grid-cols-8 @min-[39rem]:grid-cols-12 @min-[39rem]:gap-x-2 @min-[39rem]:gap-y-2.75 @min-[39rem]:p-3.5 @min-[39rem]:pb-4.25",
          "bg-muted/50 [--key-edge:var(--border)] [--key-shadow:#18181b14] dark:bg-[#151517] dark:[--key-edge:#121214] dark:[--key-shadow:#000000b3]",
          "shadow-[inset_0_1px_2px_#ffffff80,0_2px_4px_-2px_var(--key-shadow)] dark:shadow-[inset_0_1px_2px_#323236,0_2px_4px_-2px_var(--key-shadow)]",
        )}
      >
        {skillsIcon(skills, keycap)}
      </div>
    </section>
  );
};

export default SkillSection;

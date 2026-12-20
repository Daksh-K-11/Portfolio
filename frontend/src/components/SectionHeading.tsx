import { Reveal } from "@/hooks/useScrollAnimation";

type Props = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
};

/** Consistent section header: "01 / Selected work", big title, optional description and action. */
const SectionHeading = ({ index, eyebrow, title, description, action }: Props) => (
  <Reveal className="mb-12 md:mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      <p className="eyebrow mb-4 flex items-center gap-3">
        <span className="text-primary">{index}</span>
        <span className="h-px w-8 bg-border" />
        {eyebrow}
      </p>
      <h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl md:text-[3.5rem] md:leading-[1.02]">{title}</h2>
      {description && <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </Reveal>
);

export default SectionHeading;

import { skillGroups } from "@/data/profile";
import { techIcons, fallbackIcon as Fallback } from "@/lib/tech-icons";
import { Reveal } from "@/hooks/useScrollAnimation";
import SectionHeading from "./SectionHeading";
import { Spotlight } from "./ui/spotlight";

const Skill = ({ name }: { name: string }) => {
  const t = techIcons[name];
  const Icon = t?.icon ?? Fallback;
  return (
    <span className="group/skill inline-flex items-center gap-2 rounded-lg border bg-background/50 px-2.5 py-1.5 text-[13px] font-medium text-foreground/85 transition-colors hover:border-foreground/25">
      <Icon
        className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover/skill:text-[var(--brand)]"
        style={{ ["--brand" as string]: t?.color ?? "hsl(var(--primary))" }}
      />
      {name}
    </span>
  );
};

const Skills = () => (
  <section id="skills" className="relative py-20 md:py-28">
    <div className="container-x">
      <SectionHeading
        index="05"
        eyebrow="Toolkit"
        title={
          <>
            From the model to the <span className="serif-accent text-primary">app store</span>.
          </>
        }
        description="The stack I reach for to take an idea all the way: training and serving models, building the API, and shipping the interface on mobile and web."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 60} className="h-full">
            <Spotlight className="surface h-full p-6 shadow-card">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-tight">{g.title}</h3>
                <span className="font-mono text-[11px] text-muted-foreground">{String(g.skills.length).padStart(2, "0")}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{g.blurb}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {g.skills.map((s) => (
                  <Skill key={s} name={s} />
                ))}
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useScrollAnimation";
import { useCountUp } from "@/hooks/useCountUp";
import { stats } from "@/data/profile";
import { techIcons } from "@/lib/tech-icons";
import { getJson } from "@/lib/api";

const marquee = [
  "Python", "PyTorch", "TensorFlow", "OpenCV", "YOLOv8", "LLMs", "MCP Servers", "Flutter", "React",
  "TypeScript", "Django REST", "FastAPI", "PostgreSQL", "Firebase", "Docker", "Google Cloud", "Gemini API", "Next.js",
];

const inr = (n: number) => Math.round(n).toLocaleString("en-IN");

type Stat = { value: number; label: string; prefix?: string; suffix?: string; decimals?: number; format?: string };

const StatItem = ({ s, start }: { s: Stat; start: boolean }) => {
  const v = useCountUp(s.value, start);
  const shown = s.format === "inr" ? inr(v) : v.toFixed(s.decimals ?? 0);
  return (
    <div className="flex flex-col gap-2 px-4 py-7 sm:px-8 sm:py-8">
      <span className="font-mono text-[1.6rem] font-medium tracking-tight tabular-nums sm:text-4xl">
        {s.prefix}
        {shown}
        <span className="text-primary">{s.suffix}</span>
      </span>
      <span className="text-sm leading-snug text-muted-foreground">{s.label}</span>
    </div>
  );
};

const Stats = () => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [repoCount, setRepoCount] = useState<number | null>(null);

  // Keep the repo count live when the API is deployed; fall back to the static number otherwise.
  useEffect(() => {
    getJson<{ data: { publicRepos: number } }>("/api/github")
      .then((r) => setRepoCount(r.data.publicRepos))
      .catch(() => {});
  }, []);

  const items: Stat[] = stats.map((s) =>
    s.label.startsWith("Public repositories") && repoCount ? { ...s, value: repoCount } : (s as Stat),
  );

  return (
    <section aria-label="Highlights" className="border-y bg-card/30">
      <div ref={ref} className="container-x grid grid-cols-2 divide-x divide-y md:grid-cols-4 md:divide-y-0 [&>*:nth-child(3)]:border-l-0 md:[&>*:nth-child(3)]:border-l">
        {items.map((s) => (
          <StatItem key={s.label} s={s} start={inView} />
        ))}
      </div>
      <div className="relative overflow-hidden border-t py-5 mask-fade-x" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((name, i) => {
            const t = techIcons[name];
            const Icon = t?.icon;
            return (
              <span key={i} className="flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-muted-foreground">
                {Icon && <Icon className="h-4 w-4 opacity-80" />}
                {name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;

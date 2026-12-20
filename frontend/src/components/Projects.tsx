import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Github, Globe, Star } from "lucide-react";
import { projects, profile, type Project } from "@/data/profile";
import { Reveal } from "@/hooks/useScrollAnimation";
import { Spotlight } from "./ui/spotlight";
import SectionHeading from "./SectionHeading";
import { getJson } from "@/lib/api";
import { cn } from "@/lib/utils";

const Media = ({ p, className }: { p: Project; className?: string }) => (
  <div className={cn("relative aspect-[16/10] overflow-hidden bg-[#0b0c0a]", className)}>
    <img
      src={p.cover}
      alt={`${p.title} preview`}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    />
  </div>
);

const LinkButtons = ({ p, size = "md" }: { p: Project; size?: "sm" | "md" }) => (
  <div className="flex flex-wrap gap-2">
    {p.liveUrl && (
      <a
        href={p.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full bg-foreground font-medium text-background transition-transform hover:scale-[1.03]",
          size === "sm" ? "h-8 px-3.5 text-xs" : "h-10 px-5 text-sm",
        )}
      >
        <Globe className="h-3.5 w-3.5" /> Live demo
      </a>
    )}
    {p.githubUrl && (
      <a
        href={p.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors hover:border-foreground/30",
          size === "sm" ? "h-8 px-3.5 text-xs" : "h-10 px-5 text-sm",
        )}
      >
        <Github className="h-3.5 w-3.5" /> Source <ArrowUpRight className="h-3 w-3 opacity-60" />
      </a>
    )}
  </div>
);

const FeaturedProject = ({ p, i }: { p: Project; i: number }) => {
  const flip = i % 2 === 1;
  return (
    <article id={`project-${p.slug}`} className="scroll-mt-6">
      <Spotlight className="group surface overflow-hidden rounded-[1.75rem] shadow-card">
        <div className={cn("grid lg:grid-cols-2", flip && "lg:[&>*:first-child]:order-2")}>
          <div className={cn("relative bg-muted/40 p-4 sm:p-6 lg:p-8", flip ? "lg:border-l" : "lg:border-r")}>
            <Reveal direction={flip ? "right" : "left"} className="relative lg:sticky lg:top-28">
              {p.badge && (
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-black">
                  <Star className="h-3 w-3 fill-black" /> {p.badge}
                </span>
              )}
              <Media p={p} className="rounded-2xl border shadow-card" />
            </Reveal>
          </div>

          <div className="flex flex-col p-7 sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-muted-foreground">
                <span className="text-primary">0{i + 1}</span> / {p.period}
              </span>
            </div>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{p.title}</h3>
            <p className="mt-2 text-pretty text-base font-medium text-foreground/80">{p.tagline}</p>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>

            {p.metrics && (
              <dl className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border bg-border">
                {p.metrics.map((m) => (
                  <div key={m.label} className="bg-card px-4 py-4">
                    <dt className="sr-only">{m.label}</dt>
                    <dd className="font-mono text-2xl font-medium tracking-tight text-primary">{m.value}</dd>
                    <dd className="mt-1 text-xs leading-snug text-muted-foreground">{m.label}</dd>
                  </div>
                ))}
              </dl>
            )}

            <ul className="mt-7 space-y-3">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[14.5px] leading-relaxed text-muted-foreground">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="rounded-md border bg-background/50 px-2 py-1 font-mono text-[11px] text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <LinkButtons p={p} />
            </div>
          </div>
        </div>
      </Spotlight>
    </article>
  );
};

const SmallProject = ({ p }: { p: Project }) => (
  <article id={`project-${p.slug}`} className="h-full scroll-mt-6">
    <Spotlight className="group surface flex h-full flex-col overflow-hidden shadow-card">
      <Media p={p} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-1 text-sm text-foreground/75">{p.tagline}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.slice(0, 4).map((t) => (
            <span key={t} className="rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-5">
          <LinkButtons p={p} size="sm" />
        </div>
      </div>
    </Spotlight>
  </article>
);

type Gh = { publicRepos: number; recentRepos: { name: string; url: string; pushedAt: string; language: string | null }[] };

const repoUrl = (repo: string) => `https://github.com/Daksh-K-11/${repo}`;
const notableRepos = [
  { name: "trading_bot", url: repoUrl("trading_bot"), meta: "Binance CLI" },
  { name: "trader-sentiment-analysis", url: repoUrl("trader-sentiment-analysis"), meta: "211k trades" },
  { name: "Hate-Speech-Detection", url: repoUrl("Hate-Speech-Detection"), meta: "NLP" },
  { name: "Twitter-Smart-Contract", url: repoUrl("Twitter-Smart-Contract"), meta: "Solidity" },
  { name: "Social-Media-using-FastAPI", url: repoUrl("Social-Media-using-FastAPI"), meta: "FastAPI" },
];

const timeAgo = (iso: string) => {
  const d = Math.max(0, Date.now() - new Date(iso).getTime());
  const days = Math.floor(d / 86_400_000);
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  const m = Math.floor(days / 30);
  return m < 12 ? `${m}mo ago` : `${Math.floor(m / 12)}y ago`;
};

const GithubCard = () => {
  const [gh, setGh] = useState<Gh | null>(null);
  useEffect(() => {
    getJson<{ data: Gh }>("/api/github").then((r) => setGh(r.data)).catch(() => {});
  }, []);
  // Live "recently pushed" list when the API is up; a curated list otherwise, so the card is never empty.
  const rows = gh
    ? gh.recentRepos.slice(0, 5).map((r) => ({ name: r.name, url: r.url, meta: timeAgo(r.pushedAt) }))
    : notableRepos;
  return (
    <Spotlight className="surface grid h-full gap-8 p-6 shadow-card sm:grid-cols-[1fr_1.1fr] sm:p-8">
      <div className="flex flex-col justify-between gap-6">
        <div>
          <Github className="h-7 w-7" />
          <h3 className="mt-5 text-xl font-semibold tracking-tight">More on GitHub</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {gh ? gh.publicRepos : 38} public repositories: deep-learning notebooks, Flutter apps, FastAPI and Django back ends, a trading bot, a Solidity smart contract and more.
          </p>
        </div>
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 w-fit items-center gap-1.5 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
        >
          Browse all repos <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
      <div className="rounded-2xl border bg-background/50 p-4">
        <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {gh && <span className="h-1.5 w-1.5 rounded-full bg-lime" />}
          {gh ? "Recently pushed · live" : "Worth a look"}
        </p>
        <ul className="divide-y">
          {rows.map((r) => (
            <li key={r.name}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 py-2.5 font-mono text-xs text-muted-foreground hover:text-foreground">
                <span className="truncate">{r.name}</span>
                <span className="flex shrink-0 items-center gap-1.5 opacity-70">
                  {r.meta}
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Spotlight>
  );
};

const Projects = () => {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Selected work"
          title={
            <>
              Products, not just <span className="serif-accent text-primary">prototypes</span>.
            </>
          }
          description="A national-winning campus platform that AI assistants can operate, an inventory system Claude runs from one prompt, deep-learning forecasts built to survive bad sensors, and end-to-end encryption done properly."
        />

        <div className="space-y-8 md:space-y-10">
          {featured.map((p, i) => (
            <FeaturedProject key={p.slug} p={p} i={i} />
          ))}
        </div>

        <Reveal className="mb-8 mt-20 flex items-end justify-between">
          <h3 className="text-2xl font-semibold tracking-tight">More things I've built</h3>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70} className="h-full">
              <SmallProject p={p} />
            </Reveal>
          ))}
          <Reveal delay={rest.length * 70} className="h-full sm:col-span-2 lg:col-span-2">
            <GithubCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Projects;

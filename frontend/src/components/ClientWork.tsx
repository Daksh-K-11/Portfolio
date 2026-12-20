import { ArrowUpRight, Lock } from "lucide-react";
import { clients, type Client } from "@/data/profile";
import { Reveal } from "@/hooks/useScrollAnimation";
import SectionHeading from "./SectionHeading";
import { Spotlight } from "./ui/spotlight";

/** A screenshot of the live site inside a minimal browser frame. */
const BrowserFrame = ({ c }: { c: Client }) => (
  <div className="overflow-hidden rounded-2xl border bg-muted/60 shadow-card">
    <div className="flex h-9 items-center gap-3 border-b bg-background/60 px-3.5">
      <div className="flex gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
      </div>
      <div className="mx-auto flex h-6 min-w-0 max-w-[70%] flex-1 items-center justify-center gap-1.5 rounded-md border bg-background/70 px-3 font-mono text-[11px] text-muted-foreground">
        <Lock className="h-2.5 w-2.5 shrink-0 opacity-60" />
        <span className="truncate">{c.domain}</span>
      </div>
      <span className="w-[46px]" aria-hidden />
    </div>
    <div className="relative aspect-[16/10] overflow-hidden">
      {[
        { src: c.imageLight, cls: "dark:hidden" },
        { src: c.image, cls: c.imageLight ? "hidden dark:block" : "" },
      ]
        .filter((v) => v.src)
        .map((v) => (
          <img
            key={v.src}
            src={v.src}
            alt={`${c.name} website`}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03] ${v.cls}`}
          />
        ))}
    </div>
  </div>
);

const ClientCard = ({ c }: { c: Client }) => (
  <Spotlight className="group surface flex h-full flex-col p-3 shadow-card sm:p-4">
    <a href={c.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
      <BrowserFrame c={c} />
    </a>
    <div className="flex flex-1 flex-col px-2 pb-2 pt-6 sm:px-3">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            {c.category} <span className="opacity-50">·</span> {c.period}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] sm:text-[1.7rem]">{c.name}</h3>
        </div>
        <a
          href={c.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${c.name} (opens in a new tab)`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-300 hover:bg-foreground hover:text-background group-hover:border-foreground/40"
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
      <p className="mt-3 flex-1 text-pretty text-[15px] leading-relaxed text-muted-foreground">{c.description}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        <span className="rounded-full border border-primary/40 bg-lime/10 px-3 py-1 font-mono text-[11px] font-medium text-primary">
          {c.metric}
        </span>
        {c.tags.map((t) => (
          <span key={t} className="rounded-full border px-3 py-1 font-mono text-[11px] text-muted-foreground">
            {t}
          </span>
        ))}
      </div>
    </div>
  </Spotlight>
);

const ClientWork = () => (
  <section id="clients" className="relative py-20 md:py-28">
    <div className="container-x">
      <SectionHeading
        index="03"
        eyebrow="Client work"
        title={
          <>
            Live sites for <span className="serif-accent text-primary">real businesses</span>.
          </>
        }
        description="Freelance builds now in production for a Data & AI media brand, a diamond-certification lab, a wealth-management firm and a home-library app."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {clients.map((c, i) => (
          <Reveal key={c.name} delay={(i % 2) * 90} className="h-full">
            <ClientCard c={c} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          These are the public ones. Private work includes a mobile app built from scratch for a Canadian start-up and internal tools that can't be shown.
        </p>
      </Reveal>
    </div>
  </section>
);

export default ClientWork;

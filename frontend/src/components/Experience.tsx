import { ArrowDownRight, GraduationCap, Users } from "lucide-react";
import { scrollToId } from "./CommandMenu";
import { experience, education, leadership } from "@/data/profile";
import { Reveal } from "@/hooks/useScrollAnimation";
import SectionHeading from "./SectionHeading";
import { Spotlight } from "./ui/spotlight";

const Experience = () => (
  <section id="experience" className="relative py-20 md:py-28">
    <div className="container-x">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title={
          <>
            Real roles, real users, while still in <span className="serif-accent text-primary">college</span>.
          </>
        }
        description="Live trading strategies at an algo-trading firm, a production Flutter app at a digital studio, and two years of freelance builds for clients in India and Canada."
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
        {/* Timeline */}
        <ol className="relative border-l border-border">
          {experience.map((e, i) => (
            <Reveal as="li" key={`${e.org}-${e.period}`} delay={i * 60} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
              <span className={`absolute -left-[7px] top-2 grid h-3.5 w-3.5 place-items-center rounded-full border-2 border-background ring-4 ring-background ${e.current ? "bg-lime" : "bg-muted-foreground/40"}`}>
                {e.current && <span className="absolute h-3.5 w-3.5 animate-pulse-ring rounded-full bg-lime" />}
              </span>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-xl font-semibold tracking-tight">
                  {e.role} <span className="text-muted-foreground">·</span>{" "}
                  <span className="text-primary">{e.org}</span>
                </h3>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">{e.period}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="chip">{e.kind}</span>
                {e.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/15 px-2.5 py-0.5 font-mono text-[11px] text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Current
                  </span>
                )}
                {e.orgNote && <span className="text-xs text-muted-foreground">{e.orgNote}</span>}
                {e.location && <span className="text-xs text-muted-foreground">· {e.location}</span>}
              </div>
              <ul className="mt-4 space-y-2">
                {e.bullets.map((b) => (
                  <li key={b} className="relative pl-4 text-[15px] leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/60">
                    {b}
                  </li>
                ))}
              </ul>
              {e.metrics && (
                <dl className="mt-5 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-2xl border bg-border">
                  {e.metrics.map((m) => (
                    <div key={m.label} className="bg-card px-4 py-3">
                      <dt className="sr-only">{m.label}</dt>
                      <dd className="font-mono text-xl font-medium tracking-tight text-primary">{m.value}</dd>
                      <dd className="mt-0.5 text-xs leading-snug text-muted-foreground">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {e.stack && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {e.stack.map((s) => (
                    <span key={s} className="rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              )}
              {e.link && (
                <a
                  href={e.link.href}
                  onClick={(ev) => {
                    if (e.link!.href.startsWith("#")) {
                      ev.preventDefault();
                      scrollToId(e.link!.href.slice(1));
                    }
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary link-underline"
                >
                  {e.link.label} <ArrowDownRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          ))}
        </ol>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal direction="right">
            <Spotlight className="surface p-6 shadow-card">
              <div className="flex items-center gap-2 text-sm font-medium">
                <GraduationCap className="h-4 w-4 text-primary" /> Education
              </div>
              <div className="mt-5 space-y-5">
                {education.map((ed) => (
                  <div key={ed.school}>
                    <p className="font-semibold leading-snug">{ed.school}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{ed.degree}</p>
                    <div className="mt-2 flex items-center gap-3 font-mono text-xs text-muted-foreground">
                      <span>{ed.period}</span>
                      {ed.detail && <span className="rounded bg-lime/15 px-1.5 py-0.5 text-primary">{ed.detail}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </Spotlight>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <Spotlight className="surface p-6 shadow-card">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Users className="h-4 w-4 text-primary" /> Leadership
              </div>
              <div className="mt-5 space-y-4">
                {leadership.map((l) => (
                  <div key={l.org}>
                    <p className="font-semibold leading-snug">
                      {l.role}, <span className="font-normal text-muted-foreground">{l.org}</span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{l.detail}</p>
                  </div>
                ))}
              </div>
            </Spotlight>
          </Reveal>
        </aside>
      </div>
    </div>
  </section>
);

export default Experience;

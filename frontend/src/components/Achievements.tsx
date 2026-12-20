import { ArrowUpRight, Trophy } from "lucide-react";
import { achievements } from "@/data/profile";
import { Reveal } from "@/hooks/useScrollAnimation";
import SectionHeading from "./SectionHeading";
import { Spotlight } from "./ui/spotlight";

const Achievements = () => {
  const [flagship, ...rest] = achievements;
  return (
    <section id="achievements" className="relative overflow-hidden py-20 md:py-28">
      <div aria-hidden className="absolute left-1/2 top-1/3 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-lime/[0.07] blur-[120px]" />
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Awards"
          title={
            <>
              10+ wins, including the <span className="serif-accent text-primary">national</span> one.
            </>
          }
          description="I like building under pressure. Here are the competitions that taught me to scope fast, ship faster and pitch what I built."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {/* Flagship: SIH */}
          <Reveal className="md:col-span-2 lg:row-span-2">
            <a href={flagship.url} target="_blank" rel="noopener noreferrer" className="group block h-full">
              <Spotlight className="surface relative h-full min-h-[460px] overflow-hidden shadow-card">
                <img
                  src={flagship.image}
                  alt={`${flagship.title}: ${flagship.result}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                  style={{ objectPosition: flagship.imagePosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/10" />
                <div className="relative flex h-full flex-col justify-between p-7 text-white sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-black">
                      <Trophy className="h-3.5 w-3.5" /> {flagship.result}
                    </span>
                    <ArrowUpRight className="h-5 w-5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">{flagship.event}</p>
                    <h3 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{flagship.title}</h3>
                    <p className="mt-4 max-w-md text-pretty leading-relaxed text-white/80">{flagship.description}</p>
                    <div className="mt-7 flex flex-wrap gap-8 border-t border-white/15 pt-6">
                      <div>
                        <p className="font-mono text-3xl font-medium text-lime">{flagship.prize}</p>
                        <p className="mt-1 text-xs uppercase tracking-wider text-white/60">Prize</p>
                      </div>
                      <div>
                        <p className="font-mono text-3xl font-medium">500+</p>
                        <p className="mt-1 text-xs uppercase tracking-wider text-white/60">Teams nationwide</p>
                      </div>
                      <div>
                        <p className="font-mono text-3xl font-medium">#1</p>
                        <p className="mt-1 text-xs uppercase tracking-wider text-white/60">Finish</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Spotlight>
            </a>
          </Reveal>

          {rest.map((a, i) => (
            <Reveal key={a.title} delay={(i + 1) * 70}>
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="group block h-full" aria-label={`${a.title}, ${a.result}: view post`}>
                <Spotlight className="surface flex h-full flex-col overflow-hidden shadow-card">
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={a.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: a.imagePosition }}
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur">
                      {a.result}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold leading-tight tracking-tight">{a.title}</h3>
                      <span className="font-mono text-[11px] text-muted-foreground">{a.year}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{a.event}</p>
                    <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-4 font-mono text-[11px]">
                      {a.prize && <span className="text-primary">{a.prize}</span>}
                      {a.scale && <span className="text-muted-foreground">{a.scale}</span>}
                    </div>
                  </div>
                </Spotlight>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center text-sm text-muted-foreground">
          Plus <span className="font-medium text-foreground">5+ more coding competition wins</span> at college symposiums. Each card links to the original LinkedIn post.
        </Reveal>
      </div>
    </section>
  );
};

export default Achievements;

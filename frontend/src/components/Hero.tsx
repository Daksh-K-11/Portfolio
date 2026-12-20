import { useRef } from "react";
import { ArrowDown, ArrowRight, Copy, Download, MapPin, Trophy } from "lucide-react";
import portrait from "@/assets/about/daksh-portrait.webp";
import { profile } from "@/data/profile";
import socialLinks from "@/lib/social-links";
import { copyEmail, scrollToId } from "./CommandMenu";

const Hero = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Gentle 3D tilt on the portrait, driven by the cursor.
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  };
  const onLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "perspective(1000px) rotateY(0) rotateX(0)";
  };

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-32 md:pt-36">
      {/* Background: hairline grid + slow aurora */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial" />
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-lime/[0.13] blur-[120px] animate-aurora" />
        <div className="absolute right-[-10%] top-40 h-[380px] w-[480px] rounded-full bg-accent/[0.12] blur-[110px] animate-aurora [animation-delay:-6s]" />
      </div>

      <div className="container-x grid items-center gap-14 pb-20 lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:pb-28">
        {/* Copy */}
        <div>
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2.5 rounded-full border bg-background/60 py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-lime animate-pulse-ring" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              {profile.availability}
            </span>
          </div>

          <p className="eyebrow mt-8 animate-fade-up [animation-delay:80ms]">
            {profile.name} — {profile.role}
          </p>

          <h1 className="mt-4 text-balance text-[3.2rem] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-[5.6rem] animate-fade-up [animation-delay:160ms]">
            I build AI
            <br />
            that{" "}
            <span className="relative inline-block">
              <span className="serif-accent pr-2 text-primary">ships.</span>
              <svg
                aria-hidden
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-3 w-full text-lime sm:-bottom-2 sm:h-4"
              >
                <path
                  d="M3 14 C 60 4, 140 2, 297 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  pathLength={1000}
                  strokeDasharray="1000"
                  style={{ ["--len" as string]: 1000 }}
                  className="animate-draw [animation-delay:700ms]"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground animate-fade-up [animation-delay:260ms] md:text-xl">
            {profile.intro}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:360ms]">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("work");
              }}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              See my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resumePdf}
              download="Daksh_Khinvasara_Resume.pdf"
              className="inline-flex h-12 items-center gap-2 rounded-full border bg-background/60 px-6 font-medium backdrop-blur transition-colors hover:border-foreground/30"
            >
              <Download className="h-4 w-4" /> Download résumé
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="group inline-flex h-12 items-center gap-2 rounded-full px-4 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
              title="Copy email address"
            >
              <Copy className="h-4 w-4" />
              <span className="link-underline">{profile.email}</span>
            </button>
          </div>

          <div className="mt-10 flex items-center gap-2 animate-fade-up [animation-delay:440ms]">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/30 hover:text-foreground"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[400px] animate-fade-up [animation-delay:200ms] lg:max-w-none" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div
            ref={cardRef}
            className="relative transition-transform duration-300 ease-out will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-lime/40 via-transparent to-accent/40 opacity-60 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-[2rem] border bg-card shadow-card">
              <img
                src={portrait}
                alt="Portrait of Daksh Khinvasara"
                width={880}
                height={1100}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                <div>
                  <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
                  <p className="text-sm text-white/75">{profile.role}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs backdrop-blur">
                  <MapPin className="h-3 w-3" /> Chennai, IN
                </span>
              </div>
            </div>

            {/* Floating proof badges */}
            <button
              type="button"
              onClick={() => scrollToId("achievements")}
              className="absolute -left-4 top-8 flex items-center gap-3 rounded-2xl border bg-background/85 p-3 pr-4 text-left shadow-card backdrop-blur-xl animate-float sm:-left-10"
              style={{ transform: "translateZ(40px)" }}
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime text-black">
                <Trophy className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold leading-tight">National Winner</span>
                <span className="block font-mono text-[11px] text-muted-foreground">Smart India Hackathon '24</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToId("project-classtrack")}
              className="absolute -right-3 bottom-24 rounded-2xl border bg-background/85 px-4 py-3 text-left shadow-card backdrop-blur-xl animate-float [animation-delay:-3s] sm:-right-8"
              style={{ transform: "translateZ(60px)" }}
            >
              <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">classtrack.mcp</span>
              <span className="mt-0.5 block text-sm font-semibold">
                <span className="text-primary">46</span> AI-agent tools · <span className="text-primary">99%</span> CV accuracy
              </span>
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToId("work")}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground lg:flex"
      >
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" /> Scroll
      </button>
    </section>
  );
};

export default Hero;

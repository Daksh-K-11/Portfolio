import { ArrowRight, Bot, Brain, Database, LineChart, Smartphone, Globe } from "lucide-react";
import { services } from "@/data/profile";
import { Reveal } from "@/hooks/useScrollAnimation";
import { scrollToId } from "./CommandMenu";

const icons = [Brain, Bot, Smartphone, Globe, Database, LineChart];

const Services = () => (
  <section id="services" className="relative py-16 md:py-20">
    <div className="container-x">
      <div className="overflow-hidden rounded-[2rem] border bg-card/40">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="flex flex-col justify-between gap-10 border-b p-8 sm:p-12 lg:border-b-0 lg:border-r">
            <div>
              <p className="eyebrow mb-4 flex items-center gap-3">
                <span className="text-primary">06</span>
                <span className="h-px w-8 bg-border" />
                Freelance
              </p>
              <h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
                Need something <span className="serif-accent text-primary">built</span>?
              </h2>
              <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
                Alongside full-time opportunities, I take on a few freelance projects at a time. You work directly with me, from first call to launch.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="group inline-flex h-12 w-fit items-center gap-2 rounded-full bg-foreground px-6 font-medium text-background transition-transform hover:scale-[1.03]"
            >
              Start a project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </Reveal>
          <ul className="grid sm:grid-cols-2">
            {services.map((s, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Reveal
                  as="li"
                  key={s.title}
                  delay={i * 50}
                  className="group border-b p-7 transition-colors hover:bg-muted/40 sm:[&:nth-child(odd)]:border-r [&:nth-last-child(-n+2)]:sm:border-b-0 last:border-b-0"
                >
                  <Icon className="h-5 w-5 text-primary transition-transform group-hover:-translate-y-0.5" />
                  <h3 className="mt-4 font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Services;

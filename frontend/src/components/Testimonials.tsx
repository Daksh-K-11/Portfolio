import { testimonials } from "@/data/profile";
import { Reveal } from "@/hooks/useScrollAnimation";
import SectionHeading from "./SectionHeading";
import { Spotlight } from "./ui/spotlight";

/** Renders the quote with its key phrase highlighted. */
const Quote = ({ text, highlight }: { text: string; highlight: string }) => {
  const i = text.indexOf(highlight);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded bg-lime/20 px-0.5 text-foreground">{highlight}</mark>
      {text.slice(i + highlight.length)}
    </>
  );
};

const Testimonials = () => (
  <section id="testimonials" className="relative py-20 md:py-28">
    <div className="container-x">
      <SectionHeading
        index="06"
        eyebrow="Kind words"
        title={
          <>
            Clients say it <span className="serif-accent text-primary">better</span> than I can.
          </>
        }
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 90} className="h-full">
            <Spotlight as="figure" className="surface flex h-full flex-col justify-between p-7 shadow-card">
              <div>
                <span aria-hidden className="block font-serif text-7xl leading-[0.6] text-primary/70">“</span>
                <blockquote className="mt-4 text-pretty text-[15.5px] leading-relaxed text-muted-foreground">
                  <Quote text={t.text} highlight={t.highlight} />
                </blockquote>
              </div>
              <figcaption className="mt-8 flex items-center gap-3 border-t pt-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;

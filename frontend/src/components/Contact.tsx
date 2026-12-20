import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Loader2, Mail, MapPin, Send, Clock } from "lucide-react";
import { toast } from "sonner";
import { profile } from "@/data/profile";
import socialLinks from "@/lib/social-links";
import { postJson, type ApiError } from "@/lib/api";
import { Reveal } from "@/hooks/useScrollAnimation";
import { copyEmail } from "./CommandMenu";
import { cn } from "@/lib/utils";

type Fields = { name: string; email: string; subject: string; message: string };
const empty: Fields = { name: "", email: "", subject: "", message: "" };
const topics = ["Full-time role", "Internship", "Freelance project", "Just saying hi"];

const validate = (f: Fields) => {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address";
  if (f.subject.trim().length < 2) e.subject = "Please add a subject";
  if (f.message.trim().length < 10) e.message = "Tell me a little more (10+ characters)";
  return e;
};

const useChennaiTime = () => {
  const fmt = () =>
    new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: profile.timezone }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return t;
};

const Field = ({
  id, label, error, children,
}: { id: string; label: string; error?: string; children: React.ReactNode }) => (
  <div>
    <label htmlFor={id} className="mb-2 flex items-center justify-between text-sm font-medium">
      {label}
      {error && (
        <span id={`${id}-error`} role="alert" className="text-xs font-normal text-destructive">
          {error}
        </span>
      )}
    </label>
    {children}
  </div>
);

const inputCls = (err?: string) =>
  cn(
    "w-full rounded-xl border bg-background/60 px-4 py-3 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/60 focus:border-foreground/30 focus:ring-4 focus:ring-lime/15",
    err && "border-destructive/60 focus:border-destructive focus:ring-destructive/10",
  );

const Contact = () => {
  const [form, setForm] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [honeypot, setHoneypot] = useState("");
  const [slow, setSlow] = useState(false);
  const openedAt = useRef(Date.now());
  const time = useChennaiTime();

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const mailtoFallback = () =>
    `mailto:${profile.email}?subject=${encodeURIComponent(form.subject || "Hello from your portfolio")}&body=${encodeURIComponent(
      `${form.message}\n\n${form.name}`,
    )}`;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    const firstInvalid = (["name", "email", "subject", "message"] as const).find((k) => v[k]);
    if (firstInvalid) {
      // Move keyboard and screen-reader focus to the first problem, centred so the fixed navbar never hides it.
      const el = document.getElementById(firstInvalid);
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      el?.focus({ preventScroll: true });
      return;
    }

    setStatus("sending");
    // A sleeping free-tier server can take a while to wake up; say so instead of looking stuck.
    const slowTimer = setTimeout(() => setSlow(true), 6000);
    try {
      await postJson("/api/contact", { ...form, company: honeypot, elapsedMs: Date.now() - openedAt.current }, 60_000);
      setStatus("sent");
      setForm(empty);
    } catch (err) {
      setStatus("idle");
      const apiErr = err as Partial<ApiError>;
      if (apiErr?.fields) {
        setErrors(apiErr.fields as typeof errors);
        document.getElementById(Object.keys(apiErr.fields)[0])?.focus();
        return;
      }
      toast.error(apiErr?.code === "rate_limited" ? "Slow down a little" : "Couldn't send your message", {
        description:
          apiErr?.code === "rate_limited"
            ? apiErr.message
            : "The message service is unreachable right now. Your email app will open with your message ready to send.",
        duration: 8000,
      });
      if (apiErr?.code !== "rate_limited") window.location.href = mailtoFallback();
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28">
      <div aria-hidden className="absolute bottom-0 left-1/2 -z-10 h-[520px] w-[1000px] -translate-x-1/2 translate-y-1/3 rounded-full bg-lime/[0.1] blur-[130px]" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5 flex items-center justify-center gap-3">
            <span className="text-primary">07</span>
            <span className="h-px w-8 bg-border" />
            Contact
          </p>
          <h2 className="text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl">
            Let's build something <span className="serif-accent text-primary">remarkable</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
            Hiring for an AI, ML or full-stack role? Have a product idea? My inbox is open, and I reply to every message.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Direct details */}
          <Reveal direction="left" className="flex flex-col gap-4">
            <button
              type="button"
              onClick={copyEmail}
              className="group surface flex items-center justify-between gap-4 p-6 text-left shadow-card transition-colors hover:border-foreground/25"
            >
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" /> Email
                </span>
                <span className="mt-1 block truncate text-lg font-semibold tracking-tight sm:text-xl">{profile.email}</span>
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors group-hover:bg-foreground group-hover:text-background">
                <Copy className="h-4 w-4" />
              </span>
            </button>

            <div className="grid grid-cols-2 gap-4">
              <div className="surface p-5 shadow-card">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" /> Based in
                </span>
                <span className="mt-1 block font-semibold">{profile.location}</span>
              </div>
              <div className="surface p-5 shadow-card">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" /> Local time
                </span>
                <span className="mt-1 block font-semibold tabular-nums">{time} IST</span>
              </div>
            </div>

            <div className="surface p-5 shadow-card">
              <p className="text-sm text-muted-foreground">Find me on</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition-colors hover:border-foreground/25"
                  >
                    <s.icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                    <span className="truncate">{s.label}</span>
                    <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-40 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-lime animate-pulse-ring" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime" />
              </span>
              {profile.availability}.
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="right" delay={100}>
            <div className="surface relative overflow-hidden p-6 shadow-card sm:p-8">
              {status === "sent" ? (
                <div className="flex min-h-[460px] flex-col items-center justify-center text-center" role="status">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-lime text-black shadow-glow">
                    <Check className="h-8 w-8" strokeWidth={2.5} />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">Message sent!</h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">
                    Thanks for reaching out. A confirmation is on its way to your inbox, and I'll get back to you personally soon.
                  </p>
                  <button type="button" onClick={() => { setStatus("idle"); openedAt.current = Date.now(); }} className="mt-8 text-sm font-medium text-primary link-underline">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <div>
                    <p className="mb-2 text-sm font-medium">What's this about?</p>
                    <div className="flex flex-wrap gap-2">
                      {topics.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setForm((f) => ({ ...f, subject: t }));
                            setErrors((er) => ({ ...er, subject: undefined }));
                          }}
                          className={cn(
                            "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                            form.subject === t ? "border-transparent bg-foreground text-background" : "text-muted-foreground hover:border-foreground/25 hover:text-foreground",
                          )}
                          aria-pressed={form.subject === t}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Name" error={errors.name}>
                      <input id="name" name="name" autoComplete="name" value={form.name} onChange={set("name")} placeholder="Jane Doe" className={inputCls(errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} maxLength={100} />
                    </Field>
                    <Field id="email" label="Email" error={errors.email}>
                      <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="jane@company.com" className={inputCls(errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} maxLength={254} />
                    </Field>
                  </div>

                  <Field id="subject" label="Subject" error={errors.subject}>
                    <input id="subject" name="subject" value={form.subject} onChange={set("subject")} placeholder="AI Engineer role at Acme" className={inputCls(errors.subject)} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-error" : undefined} maxLength={150} />
                  </Field>

                  <Field id="message" label="Message" error={errors.message}>
                    <textarea id="message" name="message" rows={6} value={form.message} onChange={set("message")} placeholder="Tell me about the role or project…" className={cn(inputCls(errors.message), "resize-none")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} maxLength={5000} />
                    <span className="mt-1.5 block text-right font-mono text-[10.5px] text-muted-foreground">{form.message.length}/5000</span>
                  </Field>

                  {/* Honeypot: hidden from people and screen readers, irresistible to bots */}
                  <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> {slow ? "Waking up the mail server…" : "Sending…"}
                      </>
                    ) : (
                      <>
                        Send message <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    Prefer email? Write to{" "}
                    <a href={`mailto:${profile.email}`} className="text-foreground link-underline">
                      {profile.email}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;

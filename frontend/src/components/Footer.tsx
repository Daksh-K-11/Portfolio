import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import socialLinks from "@/lib/social-links";
import { scrollToId } from "./CommandMenu";

const nav = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "clients", label: "Clients" },
  { id: "achievements", label: "Awards" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Footer = () => (
  <footer className="relative overflow-hidden border-t pt-16">
    <div className="container-x">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {profile.role} in {profile.location}. Building AI that ships.
          </p>
          <Link to="/resume" className="mt-5 inline-block text-sm font-medium text-primary link-underline">
            View résumé →
          </Link>
        </div>
        <div>
          <p className="eyebrow mb-4">Sections</p>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(n.id);
                  }}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2 text-sm">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} className="text-muted-foreground transition-colors hover:text-foreground">
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed & built with React, TypeScript and Tailwind.
        </p>
        <div className="flex items-center gap-4">
          <span className="hidden font-mono sm:inline">
            Press <kbd className="rounded border px-1 py-0.5">Ctrl</kbd> <kbd className="rounded border px-1 py-0.5">K</kbd> to navigate
          </span>
          <button type="button" onClick={() => scrollToId("top")} className="inline-flex items-center gap-1.5 hover:text-foreground">
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>

    {/* Oversized wordmark */}
    <p
      aria-hidden
      className="pointer-events-none select-none whitespace-nowrap text-center text-[19vw] font-semibold leading-[0.78] tracking-[-0.06em] text-foreground/[0.04]"
    >
      {profile.firstName.toLowerCase()}.
    </p>
  </footer>
);

export default Footer;

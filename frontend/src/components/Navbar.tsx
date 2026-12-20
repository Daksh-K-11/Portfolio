import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X, Command as CommandIcon, ArrowUpRight } from "lucide-react";
import CommandMenu, { scrollToId } from "./CommandMenu";
import { useActiveSection } from "@/hooks/useActiveSection";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const links = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "clients", label: "Clients" },
  { id: "achievements", label: "Awards" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
const ids = links.map((l) => l.id);

export const ThemeToggle = ({ className }: { className?: string }) => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        className,
      )}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      <Sun className="h-[18px] w-[18px] rotate-0 scale-100 transition-transform duration-500 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-transform duration-500 dark:rotate-0 dark:scale-100" />
    </button>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const active = useActiveSection(ids);
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 24);
        setProgress(max > 0 ? y / max : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const go = (id: string) => {
    setMobileOpen(false);
    scrollToId(id);
  };

  return (
    <>
      {/* Reading progress */}
      <div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-lime"
        style={{ transform: `scaleX(${progress})` }}
      />

      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
        <nav
          aria-label="Main"
          className={cn(
            "flex w-full max-w-6xl items-center justify-between rounded-full border px-2 py-1.5 transition-all duration-500",
            scrolled || mobileOpen
              ? "border-border bg-background/75 shadow-card backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              go("top");
            }}
            className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
            aria-label={`${profile.name}, back to top`}
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground font-mono text-[11px] font-semibold text-background transition-transform duration-500 group-hover:rotate-[360deg]">
              {profile.initials}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight sm:block">{profile.name}</span>
          </a>

          <div className="hidden items-center gap-0.5 md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                  active === l.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === l.id && <span className="absolute inset-0 -z-10 rounded-full bg-muted" />}
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden h-9 items-center gap-2 rounded-full border px-3 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground lg:flex"
              aria-label="Open command menu"
            >
              <CommandIcon className="h-3.5 w-3.5" />
              {isMac ? "⌘" : "Ctrl"} K
            </button>
            <ThemeToggle />
            <Link
              to="/resume"
              className="hidden h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98] sm:flex"
            >
              Résumé <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted md:hidden"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile sheet */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transition-opacity duration-300 md:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <ul className="space-y-1">
            {links.map((l, i) => (
              <li
                key={l.id}
                className={cn("transition-all duration-500", mobileOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}
                style={{ transitionDelay: mobileOpen ? `${80 + i * 50}ms` : "0ms" }}
              >
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.id);
                  }}
                  className="flex items-baseline gap-4 py-2 text-4xl font-semibold tracking-tight"
                >
                  <span className="font-mono text-xs text-primary">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            <Link to="/resume" className="flex-1 rounded-full bg-foreground py-3.5 text-center font-medium text-background">
              View résumé
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setCmdOpen(true);
              }}
              className="rounded-full border px-5 font-mono text-sm"
              aria-label="Open command menu"
            >
              <CommandIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <CommandMenu open={cmdOpen} setOpen={setCmdOpen} />
    </>
  );
};

export default Navbar;

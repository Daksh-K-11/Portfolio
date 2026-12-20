import { useEffect } from "react";
import { Command } from "cmdk";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useTheme } from "next-themes";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowRight, Briefcase, Copy, FileText, FolderGit2, Download, Globe, Mail, Moon, Sun, Trophy, User, Wrench, MessageSquare,
} from "lucide-react";
import { profile, projects } from "@/data/profile";
import socialLinks from "@/lib/social-links";

type Props = { open: boolean; setOpen: (v: boolean | ((p: boolean) => boolean)) => void };

export const sections = [
  { id: "top", label: "Home", icon: User },
  { id: "work", label: "Selected work", icon: FolderGit2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "clients", label: "Client work", icon: Globe },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "testimonials", label: "Testimonials", icon: MessageSquare },
  { id: "contact", label: "Contact", icon: Mail },
];

export const scrollToId = (id: string) => {
  if (id === "top") return window.scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(profile.email);
    toast.success("Email copied", { description: profile.email });
  } catch {
    window.location.href = `mailto:${profile.email}`;
  }
};

const itemCls =
  "flex cursor-pointer select-none items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground outline-none transition-colors data-[selected=true]:bg-muted data-[selected=true]:text-foreground";
const groupCls =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.18em] [&_[cmdk-group-heading]]:text-muted-foreground/70";

const CommandMenu = ({ open, setOpen }: Props) => {
  const { resolvedTheme, setTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const run = (fn: () => void) => {
    setOpen(false);
    // Let the dialog close before scrolling so focus restoration doesn't fight the scroll.
    setTimeout(fn, 60);
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      loop
      overlayClassName="fixed inset-0 z-[70] bg-background/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0"
      contentClassName="fixed left-1/2 top-[14vh] z-[71] w-[92vw] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border bg-popover/95 shadow-2xl backdrop-blur-xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
    >
      <DialogPrimitive.Title className="sr-only">Command menu</DialogPrimitive.Title>
      <DialogPrimitive.Description className="sr-only">Jump to a section or project, or run a quick action.</DialogPrimitive.Description>
      <div className="flex items-center gap-3 border-b px-4">
        <ArrowRight className="h-4 w-4 text-primary" />
        <Command.Input
          placeholder="Jump to a section, project or action…"
          className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
        />
        <kbd className="hidden rounded border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">ESC</kbd>
      </div>
      <Command.List className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-10 text-center text-sm text-muted-foreground">Nothing found.</Command.Empty>

        <Command.Group heading="Quick actions" className={groupCls}>
          <Command.Item className={itemCls} onSelect={() => run(copyEmail)}>
            <Copy className="h-4 w-4" /> Copy email address
            <span className="ml-auto font-mono text-[11px] text-muted-foreground/70">{profile.email}</span>
          </Command.Item>
          <Command.Item className={itemCls} onSelect={() => run(() => window.open(profile.resumePdf, "_blank"))}>
            <Download className="h-4 w-4" /> Download resume (PDF)
          </Command.Item>
          <Command.Item className={itemCls} onSelect={() => run(() => navigate("/resume"))}>
            <FileText className="h-4 w-4" /> View resume page
          </Command.Item>
          <Command.Item
            className={itemCls}
            onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
          >
            {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Switch to {resolvedTheme === "dark" ? "light" : "dark"} theme
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Navigate" className={groupCls}>
          {sections.map((s) => (
            <Command.Item key={s.id} className={itemCls} onSelect={() => run(() => scrollToId(s.id))}>
              <s.icon className="h-4 w-4" /> {s.label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Projects" className={groupCls}>
          {projects.map((p) => (
            <Command.Item
              key={p.slug}
              value={`${p.title} ${p.tags.join(" ")}`}
              className={itemCls}
              onSelect={() => run(() => scrollToId(`project-${p.slug}`))}
            >
              <FolderGit2 className="h-4 w-4" /> {p.title}
              <span className="ml-auto truncate pl-4 text-xs text-muted-foreground/70">{p.tags.slice(0, 2).join(" · ")}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Profiles" className={groupCls}>
          {socialLinks.map((s) => (
            <Command.Item key={s.label} className={itemCls} onSelect={() => run(() => window.open(s.href, "_blank", "noopener"))}>
              <s.icon className="h-4 w-4" /> {s.label}
              <span className="ml-auto font-mono text-[11px] text-muted-foreground/70">{s.handle}</span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
      <div className="flex items-center justify-between border-t px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>↑↓ navigate · ↵ select</span>
        <span>{profile.name}</span>
      </div>
    </Command.Dialog>
  );
};

export default CommandMenu;

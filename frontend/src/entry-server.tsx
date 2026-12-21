/**
 * Build-time only (see scripts/prerender.mjs). Never shipped to the browser.
 *
 * 1. render(url): the real React app rendered to HTML, so crawlers, link previews and scripts that don't run
 *    JavaScript still get the full page content.
 * 2. Machine-readable views of src/data/profile.ts: llms.txt, profile.json, résumé markdown and JSON-LD.
 */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";
import {
  achievements,
  clients,
  education,
  experience,
  leadership,
  profile,
  projects,
  services,
  skillGroups,
  testimonials,
} from "./data/profile";

export const SITE = "https://dakshk.tech";

export function render(url: string): string {
  return renderToString(
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <StaticRouter location={url}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </StaticRouter>
    </ThemeProvider>,
  );
}

const abs = (u?: string) => (!u ? undefined : u.startsWith("http") ? u : SITE + u);
const github = profile.socials.github.replace(/\/$/, "");

/** Everything on the site as one JSON document (served at /profile.json). */
export function profileJson() {
  return {
    $comment: "Machine-readable profile of Daksh Khinvasara, generated from the same data as https://dakshk.tech. Free to use.",
    updated: new Date().toISOString().slice(0, 10),
    person: {
      name: profile.name,
      role: profile.role,
      location: profile.location,
      timezone: profile.timezone,
      email: profile.email,
      availability: profile.availability,
      headline: profile.headline,
      summary: profile.summary,
      website: SITE,
      resumePdf: abs(profile.resumePdf),
      resumeMarkdown: `${SITE}/resume.md`,
      links: { ...profile.socials, github },
    },
    education,
    experience: experience.map(({ role, org, orgNote, period, location, kind, summary, bullets, metrics, stack }) => ({
      role, org, orgNote, period, location, kind, summary, highlights: bullets, metrics, stack,
    })),
    clientWork: clients.map(({ name, url, category, period, description, metric, tags }) => ({
      name, url, category, period, description, metric, stack: tags,
    })),
    projects: projects.map(({ slug, title, tagline, period, badge, description, highlights, metrics, tags, githubUrl, liveUrl, cover }) => ({
      slug, title, tagline, period, badge, description, highlights, metrics, stack: tags,
      githubUrl, liveUrl, image: abs(cover),
    })),
    achievements: achievements.map(({ title, event, result, description, year, prize, scale, url }) => ({
      title, event, result, year, prize, scale, description, url,
    })),
    leadership,
    skills: Object.fromEntries(skillGroups.map((g) => [g.title, g.skills])),
    services,
    testimonials: testimonials.map(({ name, role, text }) => ({ name, role, text })),
  };
}

/** schema.org graph embedded in every page: Person + the site + the profile page + projects. */
export function jsonLd(pageUrl: string, pageName: string) {
  const personId = `${SITE}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        givenName: profile.firstName,
        familyName: profile.name.split(" ").slice(-1)[0],
        url: `${SITE}/`,
        image: `${SITE}/og-image.png`,
        email: `mailto:${profile.email}`,
        jobTitle: profile.role,
        description: profile.summary,
        address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
        alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
        hasCredential: education.map((e) => ({
          "@type": "EducationalOccupationalCredential", name: e.degree, recognizedBy: { "@type": "Organization", name: e.school },
        })),
        award: achievements.map((a) => `${a.title}: ${a.result} (${a.year})`),
        knowsAbout: skillGroups.flatMap((g) => g.skills),
        hasOccupation: experience.map((e) => ({
          "@type": "Occupation",
          name: e.role,
          description: e.summary,
          ...(e.org !== "Independent" && { employer: { "@type": "Organization", name: e.org } }),
          ...(e.location && { occupationLocation: { "@type": "City", name: e.location } }),
          ...(e.stack && { skills: e.stack.join(", ") }),
        })),
        sameAs: [profile.socials.linkedin, github, profile.socials.leetcode, profile.socials.gfg],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: profile.name,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": pageUrl.endsWith("/resume") ? "WebPage" : "ProfilePage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: pageName,
        isPartOf: { "@id": `${SITE}/#website` },
        mainEntity: { "@id": personId },
        dateModified: new Date().toISOString().slice(0, 10),
      },
      ...projects.map((p) => ({
        "@type": "SoftwareSourceCode",
        "@id": `${SITE}/#project-${p.slug}`,
        name: p.title,
        description: `${p.tagline}. ${p.description}`,
        ...(p.githubUrl && { codeRepository: p.githubUrl }),
        ...(p.liveUrl && { url: p.liveUrl }),
        ...(p.period && { dateCreated: p.period.match(/\d{4}/)?.[0] }),
        image: abs(p.cover),
        keywords: p.tags.join(", "),
        author: { "@id": personId },
      })),
    ],
  };
}

const bullets = (items: string[]) => items.map((b) => `- ${b}`).join("\n");

/** Short guide for AI assistants (https://llmstxt.org). Served at /llms.txt. */
export function llmsTxt() {
  return `# ${profile.name}

> ${profile.role} based in ${profile.location}. ${profile.summary}

${profile.availability}. Contact: ${profile.email} · ${SITE}

## Key pages
- [Portfolio](${SITE}/): experience, client work, projects, achievements, skills and testimonials
- [Résumé (web)](${SITE}/resume): one-page résumé
- [Résumé (markdown)](${SITE}/resume.md): the full profile as plain markdown
- [Résumé (PDF)](${abs(profile.resumePdf)})
- [Profile (JSON)](${SITE}/profile.json): structured data for scripts and tools

## Experience
${experience.map((e) => `- **${e.role}**, ${e.org === "Independent" ? "self-employed" : e.org}${e.period ? ` (${e.period})` : ""}: ${e.summary}`).join("\n")}

## Client work
${clients.map((c) => `- [${c.name}](${c.url}) (${c.category}, ${c.period}): ${c.metric}`).join("\n")}

## Projects
${projects.map((p) => `- [${p.title}](${p.githubUrl ?? p.liveUrl ?? SITE})${p.period ? ` (${p.period})` : ""}: ${p.tagline}`).join("\n")}

## Achievements
${achievements.map((a) => `- ${a.title}: ${a.result} (${a.year})${a.scale ? `, ${a.scale}` : ""}`).join("\n")}

## Elsewhere
- [GitHub](${github})
- [LinkedIn](${profile.socials.linkedin})
- [LeetCode](${profile.socials.leetcode})
`;
}

/** The complete profile as markdown. Served at /resume.md and /llms-full.txt. */
export function profileMarkdown() {
  return `# ${profile.name}

**${profile.role}** · ${profile.location} · ${profile.email} · ${SITE}
LinkedIn: ${profile.socials.linkedin} · GitHub: ${github}

${profile.summary}

**Availability:** ${profile.availability}

## Education
${education.map((e) => `- **${e.degree}**, ${e.school} (${e.period})${e.detail ? `. ${e.detail}` : ""}`).join("\n")}

## Experience
${experience
  .map(
    (e) => `### ${e.role}, ${e.org === "Independent" ? "Self-employed" : e.org}${e.period ? ` (${e.period})` : ""}
${[e.location, e.orgNote].filter(Boolean).join(" · ")}

${bullets(e.bullets)}${e.stack ? `\n\nStack: ${e.stack.join(", ")}` : ""}`,
  )
  .join("\n\n")}

## Client work
${clients
  .map(
    (c) => `### ${c.name} (${c.period})
${c.url} · ${c.category}

${c.description}

Result: ${c.metric}. Stack: ${c.tags.join(", ")}`,
  )
  .join("\n\n")}

## Projects
${projects
  .map(
    (p) => `### ${p.title}${p.period ? ` (${p.period})` : ""}${p.badge ? `: ${p.badge}` : ""}
${p.tagline}${p.githubUrl ? `\nCode: ${p.githubUrl}` : ""}${p.liveUrl ? `\nLive: ${p.liveUrl}` : ""}

${p.description}

${bullets(p.highlights)}

Stack: ${p.tags.join(", ")}`,
  )
  .join("\n\n")}

## Achievements
${achievements.map((a) => `- **${a.title}: ${a.result}** (${a.year}). ${a.description}`).join("\n")}

## Leadership
${leadership.map((l) => `- **${l.role}**, ${l.org}: ${l.detail}`).join("\n")}

## Skills
${skillGroups.map((g) => `- **${g.title}:** ${g.skills.join(", ")}`).join("\n")}

## Testimonials
${testimonials.map((t) => `> ${t.text}\n>\n> ${t.name}, ${t.role}`).join("\n\n")}
`;
}

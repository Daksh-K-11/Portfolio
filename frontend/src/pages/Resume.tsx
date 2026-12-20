import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { profile, experience, projects, education } from "@/data/profile";

/**
 * One-page, ATS-friendly resume (single column, real text, standard headings).
 * Facts come from profile.ts; the bullets below are condensed versions of the site's copy so it fits one A4 page.
 * Regenerate the PDF after edits with:  npm run resume:pdf  (see scripts/build-resume.mjs)
 */

// Condensed bullets per experience entry, keyed by org (same order as profile.experience).
const expBullets: Record<string, string[]> = {
  "Nijanand Tech": [
    "Built algo-trading strategies for F&O (grid, straddle, strangle, arbitrage and more), now paper-trading on live market data",
    "Built a futures calendar-spread scanner ranking every NFO pair by annualised yield (FastAPI + React/TypeScript dashboard)",
    "Automated daily Zerodha Kite login and token refresh with scheduled jobs; batched live quotes across all NFO futures",
  ],
  WeDigiStudio: ["Built a production-grade, cross-platform Flutter app with a scalable, user-friendly architecture over a 9-month internship"],
  Independent: [
    "The Ravit Show (Data & AI media, 1.1M+ YouTube subscribers): built an LLM pipeline that auto-generates and publishes blog posts (450+ live) and a press-release publishing pipeline in Next.js",
    "JP Diamond Lab: website for a diamond-certification lab, with online report verification for customers",
    "Sipurway: wealth-advisory website with 5 investment calculators and an investor risk-profile quiz",
    "Aranya's Library: Next.js, FastAPI and MongoDB app that finds books across 3 catalogues by ISBN or barcode, with OCR",
    "Built and optimised a Flutter mobile app from scratch for a Canadian start-up",
  ],
};

const resumeProjects: { slug: string; stack: string; when: string; bullets: string[] }[] = [
  {
    slug: "classtrack",
    stack: "Django REST, React, Flutter, FastMCP, InsightFace, YOLO, Gemini",
    when: "2024 – present",
    bullets: [
      "Face-recognition attendance that identifies a full class of ~30 students in one camera frame from a single enrolment photo each: 99% accurate, live for 200+ students, saving ~5 min per class",
      "Built an MCP server exposing 46 role-filtered tools over OAuth 2.1 + PKCE, so Claude and ChatGPT act as the signed-in user without ever seeing a password; every call is audited",
      "Gemini RAG assistant over course PDFs, AI feedback summaries, YOLO engagement monitoring and Firebase panic alerts",
      "One Django REST API behind React and Flutter apps; 71 automated tests, including 38 security regressions",
    ],
  },
  {
    slug: "inventory-agents",
    stack: "MCP, Claude, multi-agent LLMs, RAG, ARIMA, Django REST, Flutter",
    when: "Dec 2024 – 2026",
    bullets: [
      "MCP server lets Claude run multi-step operations (create products, transfer stock between branches, run forecasts) from a single prompt; 1,000+ products tracked",
      "8 cooperating AI agents handle demand forecasting, supplier choice, purchase orders, anomaly detection and cost control",
      "RAG over live stock data answers plain-English questions; ARIMA forecasts drive replenishment and shift auto-scheduling; QR tracking across zones with role-based access",
    ],
  },
  {
    slug: "aerosense",
    stack: "PyTorch, LSTM, Transformer, LightGBM",
    when: "2026",
    bullets: [
      "Forecasts AQI 1–24 h ahead with LSTM, BiLSTM-attention and Transformer models in a conformal hybrid ensemble",
      "Stress-tested on 4,600+ injected sensor faults (noise, drift, outages); robustness proven by ablation",
    ],
  },
  {
    slug: "citadel",
    stack: "Flutter, libsodium, SQLCipher, Firestore",
    when: "2026",
    bullets: [
      "Zero-knowledge vault: Argon2id + XChaCha20-Poly1305, local-first SQLCipher with encrypted sync, TOTP, HIBP checks",
    ],
  },
];

// Condensed for one page. The site uses the richer skillGroups in profile.ts; keep them in sync when editing.
const skillRows: { label: string; items: string }[] = [
  { label: "Languages", items: "Python, TypeScript, JavaScript, Dart, SQL, Java, C++" },
  { label: "Machine Learning", items: "Deep learning, PyTorch, TensorFlow, scikit-learn, CNN, LSTM, Transformers, LightGBM, ARIMA, NLP" },
  { label: "Generative AI & CV", items: "LLMs, RAG, AI agents, multi-agent systems, MCP, prompt engineering, OpenCV, YOLOv8, InsightFace" },
  { label: "Web & Mobile", items: "React, Next.js, Tailwind CSS, Flutter, FastAPI, Django REST Framework, Flask, REST APIs, OAuth 2.1/JWT" },
  { label: "Data & Tools", items: "PostgreSQL, MySQL, MongoDB, Pandas, NumPy, Git, Docker, Google Cloud, Selenium, Kite Connect" },
];

// Achievements as plain one-line sentences (no columns), which ATS parsers read reliably.
const achievementLines = [
  "National Winner, Smart India Hackathon 2024 (Govt. of India): ₹1,00,000 prize, 500+ teams nationwide",
  "1st Place, Hackmageddon (₹10,000, 300+ teams) | 1st Place, Codeathon 2.0 (₹10,000, 50+ colleges)",
  "3rd Place, Conocithon 3.0 (100+ teams) | Special Prize, Codeathon 3.0 (600+ teams statewide) | 5+ symposium wins",
];

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-1 border-b border-zinc-300 pb-0.5 text-[10pt] font-bold uppercase text-zinc-900">
    {children}
  </h2>
);

const Row = ({ left, right }: { left: React.ReactNode; right: React.ReactNode }) => (
  <div className="flex items-baseline justify-between gap-4">
    <div className="min-w-0">{left}</div>
    <div className="shrink-0 tabular-nums text-zinc-600">{right}</div>
  </div>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-4 marker:text-zinc-400">
    {items.map((b) => (
      <li key={b} className="pl-0.5">
        {b}
      </li>
    ))}
  </ul>
);

const Resume = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = `${profile.name} · Resume`;
    return () => {
      document.title = prev;
    };
  }, []);

  const contacts: { label: string; href?: string }[] = [
    { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: "dakshk.tech", href: "https://dakshk.tech" },
    { label: "linkedin.com/in/daksh-khinvasara", href: profile.socials.linkedin },
    { label: "github.com/Daksh-K-11", href: profile.socials.github },
  ];
  const [edu] = education;

  return (
    <div className="min-h-screen bg-muted/40 print:bg-white">
      {/* Toolbar (screen only) */}
      <div className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex max-w-[210mm] items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </Link>
          <div className="flex gap-2">
            <button type="button" onClick={() => window.print()} className="hidden h-9 items-center gap-2 rounded-full border px-4 text-sm sm:inline-flex">
              <Printer className="h-4 w-4" /> Print
            </button>
            <a
              href={profile.resumePdf}
              download="Daksh_Khinvasara_Resume.pdf"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background"
            >
              <Download className="h-4 w-4" /> Download PDF
            </a>
          </div>
        </div>
      </div>

      {/* A4 sheet */}
      <div className="overflow-x-auto py-8 print:overflow-visible print:p-0">
        <article
          id="resume-sheet"
          className="resume-sheet mx-auto flex h-[297mm] w-[210mm] flex-col bg-white px-[13mm] py-[10mm] text-[8.9pt] leading-[1.38] text-zinc-800 shadow-2xl ring-1 ring-black/5 print:shadow-none print:ring-0"
          style={{ fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif", colorScheme: "light" }}
        >
          <header className="flex items-end justify-between gap-6 border-b-2 border-zinc-900 pb-2">
            <div>
              <h1 className="text-[21pt] font-semibold leading-none tracking-[-0.03em] text-zinc-950">{profile.name}</h1>
              <p className="mt-1.5 text-[10pt] font-medium text-zinc-700">AI & Full-Stack Engineer | Smart India Hackathon 2024 National Winner | {profile.location}</p>
            </div>
          </header>
          <p className="mt-1.5 flex flex-wrap gap-x-1.5 text-[8.3pt] text-zinc-700">
            {contacts.map((c, i) => (
              <span key={c.label} className="whitespace-nowrap">
                {i > 0 && <span className="mr-1.5 text-zinc-300">|</span>}
                {c.href ? <a href={c.href}>{c.label}</a> : c.label}
              </span>
            ))}
          </p>

          {/* Sections share any spare height evenly, so the page is always filled top to bottom. */}
          <div id="resume-body" className="mt-1 flex flex-1 flex-col justify-between">
          <section>
          <H>Summary</H>
          <p className="text-pretty">
            AI and full-stack engineer and Smart India Hackathon 2024 national winner (B.Tech AI & Data Science, CGPA 8.6). Builds
            production machine learning, computer vision and generative AI systems (LLMs, RAG, AI agents, MCP) with the Python APIs and
            React/Flutter apps around them. Building live algorithmic-trading strategies at Nijanand Tech; shipped apps for 5 clients.
          </p>
          </section>

          <section>
          <H>Education</H>
          <Row
            left={
              <span>
                <span className="font-semibold text-zinc-950">{edu.school}</span>
                <span className="text-zinc-400"> | </span>
                {edu.degree}
                <span className="text-zinc-400"> | </span>
                <span className="font-medium text-zinc-950">{edu.detail}</span>
              </span>
            }
            right={edu.period}
          />
          </section>

          <section>
          <H>Experience</H>
          <div className="space-y-1">
            {experience.map((e) => (
              <div key={`${e.org}-${e.period}`}>
                <Row
                  left={
                    <span>
                      <span className="font-semibold text-zinc-950">{e.role}</span>
                      <span className="text-zinc-400"> | </span>
                      <span className="font-medium text-zinc-900">{e.kind === "Freelance" ? "Self-employed" : e.org}</span>
                      {(e.kind === "Freelance" || e.location) && (
                        <span className="text-zinc-500"> | {e.kind === "Freelance" ? "Remote" : e.location + ", India"}</span>
                      )}
                    </span>
                  }
                  right={e.period}
                />
                <Bullets items={expBullets[e.org] ?? e.bullets} />
              </div>
            ))}
          </div>
          </section>

          <section>
          <H>Projects</H>
          <div className="space-y-1">
            {resumeProjects.map((rp) => {
              const p = projects.find((x) => x.slug === rp.slug)!;
              return (
                <div key={p.slug}>
                  <Row
                    left={
                      <span>
                        <a href={p.githubUrl} className="font-semibold text-zinc-950">
                          {p.title}
                        </a>
                        {p.badge && (
                          <>
                            <span className="text-zinc-400"> | </span>
                            <span className="rounded bg-[#d9f99d] px-1 py-px text-[7.5pt] font-semibold text-zinc-900">{p.badge}</span>
                          </>
                        )}
                        <span className="text-zinc-500"> | {rp.stack}</span>
                      </span>
                    }
                    right={rp.when}
                  />
                  <Bullets items={rp.bullets} />
                </div>
              );
            })}
          </div>
          </section>

          <section>
          <H>Achievements & Leadership</H>
          <Bullets
            items={[
              ...achievementLines,
              "Tech-Ops, Google Developer Groups | App Development Lead, Intellexa Club: workshops, mentoring, 4+ events hosted",
            ]}
          />
          </section>

          <section>
          <H>Skills</H>
          <div className="grid grid-cols-[118px_1fr] gap-x-3">
            {skillRows.map((r) => (
              <div key={r.label} className="contents">
                <span className="font-semibold text-zinc-950">{r.label}</span>
                <span>{r.items}</span>
              </div>
            ))}
          </div>
          </section>

          </div>
        </article>
      </div>
    </div>
  );
};

export default Resume;

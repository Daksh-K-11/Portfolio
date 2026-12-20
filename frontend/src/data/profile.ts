/**
 * Single source of truth for everything on the site AND the /resume page.
 * Edit facts here once; the portfolio, the printable resume and the PDF all follow.
 */
import sihImg from "@/assets/achievements/sih.webp";
import hackmageddonImg from "@/assets/achievements/hackmeggadon.webp";
import codeathon2Img from "@/assets/achievements/codeathon-2-win.webp";
import codeathon3Img from "@/assets/achievements/codeathon-special-prize.webp";
import conocithonImg from "@/assets/achievements/conocithon-3.webp";

// Project covers: rendered from real repo screenshots where they exist (ClassTrack, AeroSense, Geo Alarm),
// drawn UI otherwise. Client images are screenshots of the live sites.
import classtrackCover from "@/assets/covers/classtrack.webp";
import aerosenseCover from "@/assets/covers/aerosense.webp";
import citadelCover from "@/assets/covers/citadel.webp";
import inventoryCover from "@/assets/covers/inventory.webp";
import geoAlarmCover from "@/assets/covers/geoalarm.webp";
import parkingCover from "@/assets/covers/parking.webp";
import plantCover from "@/assets/covers/plant.webp";
import musicCover from "@/assets/covers/music.webp";

import ravitShot from "@/assets/clients/ravit.webp";
import jpdShot from "@/assets/clients/jp-diamond-lab.webp";
import sipurwayShot from "@/assets/clients/sipurway.webp";
import aranyaShot from "@/assets/clients/aranyas-library.webp";
import aranyaShotLight from "@/assets/clients/aranyas-library-light.webp";

export const profile = {
  name: "Daksh Khinvasara",
  firstName: "Daksh",
  initials: "DK",
  role: "AI & Full-Stack Engineer",
  location: "Chennai, India",
  timezone: "Asia/Kolkata",
  email: "khinvasara.daksh@gmail.com",
  phone: "+91 63797 81318",
  availability: "Open to internships, full-time roles & freelance work",
  resumePdf: "/Daksh_Khinvasara_Resume.pdf",
  headline: "I build AI that ships.",
  intro:
    "National winner of Smart India Hackathon 2024. I take computer vision, deep learning and AI agents from notebook to product: the model, the secure API behind it and the Flutter or React app people actually use.",
  summary:
    "AI & Data Science undergraduate (CGPA 8.6) and national winner of Smart India Hackathon 2024. Builds end-to-end AI products, from computer-vision pipelines and multi-agent systems to the Flutter, React and FastAPI apps that put them in users' hands. Currently building live algorithmic-trading strategies at Nijanand Tech; previously shipped a production Flutter app at WeDigiStudio and live websites for clients in media, finance and diamond certification.",
  socials: {
    linkedin: "https://www.linkedin.com/in/daksh-khinvasara/",
    github: "https://github.com/Daksh-K-11/",
    leetcode: "https://leetcode.com/u/daksh1105/",
    gfg: "https://www.geeksforgeeks.org/profile/khinvasaywyg",
  },
};

export const stats = [
  { value: 100000, prefix: "₹", format: "inr", label: "Smart India Hackathon national prize", suffix: "" },
  { value: 10, suffix: "+", label: "Hackathon & coding competition wins" },
  { value: 99, suffix: "%", label: "Face-recognition attendance accuracy" },
  { value: 38, suffix: "", label: "Public repositories on GitHub" },
] as const;

export type Experience = {
  role: string;
  org: string;
  orgNote?: string;
  period: string;
  location?: string;
  kind: "Internship" | "Freelance";
  current?: boolean;
  summary: string;
  bullets: string[];
  metrics?: { value: string; label: string }[];
  stack?: string[];
  /** In-page anchor or URL for "see the work". */
  link?: { label: string; href: string };
};

export const experience: Experience[] = [
  {
    role: "AI Intern",
    org: "Nijanand Tech",
    orgNote: "Algorithmic trading",
    period: "2026 – Present",
    location: "Bengaluru",
    kind: "Internship",
    current: true,
    summary: "Builds and runs algorithmic trading strategies and the market tooling behind them.",
    bullets: [
      "Implemented live algorithmic strategies for Indian F&O, including grid, straddle, strangle and arbitrage, now running on live market data and being paper-traded and evaluated",
      "Built a futures calendar-spread scanner that ranks every NSE F&O futures pair by annualised yield, with a FastAPI back end and a React + TypeScript dashboard",
      "Automated the daily Zerodha Kite login and token refresh with scheduled jobs, and batched live quotes across the entire NFO futures universe",
      "Automated recurring market-data collection with Selenium",
    ],
    metrics: [
      { value: "4+", label: "strategy families live" },
      { value: "All", label: "NFO futures pairs scanned" },
      { value: "0", label: "manual logins a day" },
    ],
    stack: ["Python", "FastAPI", "Kite Connect", "pandas", "APScheduler", "React", "TypeScript", "Selenium"],
  },
  {
    role: "App Developer Intern",
    org: "WeDigiStudio",
    period: "Apr 2025 – Dec 2025",
    kind: "Internship",
    summary: "Built a production-grade, cross-platform app in Flutter.",
    bullets: [
      "Developed a production-level, cross-platform mobile app in Flutter over a 9-month internship",
      "Focused on a user-friendly, scalable architecture ready for real users",
    ],
    stack: ["Flutter", "Dart"],
  },
  {
    role: "Freelance Full-Stack Developer",
    org: "Independent",
    orgNote: "Clients in India and Canada",
    period: "Oct 2024 – Present",
    kind: "Freelance",
    summary: "Websites and apps for businesses, owned end to end.",
    bullets: [
      "Shipped live websites and apps for clients in media, diamond certification, wealth management and publishing, from brief and design to deployment and hand-over",
      "Built AI content pipelines for a Data & AI talk show with 1.1M+ YouTube subscribers: automated blog generation and publishing (450+ posts) and a press-release pipeline",
      "Built and optimised a mobile app from scratch for a Canadian start-up (Oct 2024 – Jan 2025)",
    ],
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "MongoDB", "Flutter"],
    link: { label: "See the client work", href: "#clients" },
  },
];

export type Client = {
  name: string;
  url: string;
  domain: string;
  category: string;
  period: string;
  /** Screenshot of the live site; `imageLight` (optional) is shown when the portfolio is in light mode. */
  image: string;
  imageLight?: string;
  description: string;
  metric: string;
  tags: string[];
};

export const clients: Client[] = [
  {
    name: "The Ravit Show",
    url: "https://www.theravitshow.com/",
    domain: "theravitshow.com",
    category: "Media · Data & AI community",
    period: "Jan – Feb 2026",
    image: ravitShot,
    description:
      "Site for a Data & AI talk show with 1.1M+ YouTube subscribers, run on AI content pipelines. An automated blog pipeline turns the day's Data & AI news into drafted, SEO-ready posts and publishes them (450+ so far), and a release pipeline turns event and product-launch coverage into dated press-release pages. Also migrated the old WordPress blog by web scraping and built the events and media-kit lead flows.",
    metric: "450+ AI-generated posts",
    tags: ["Next.js", "LLM pipelines", "Automated publishing", "Web scraping", "WordPress migration"],
  },
  {
    name: "JP Diamond Lab",
    url: "https://www.jpdiamondlab.in/",
    domain: "jpdiamondlab.in",
    category: "Diamond certification lab",
    period: "Oct 2025 – Jan 2026",
    image: jpdShot,
    description:
      "Website for a Chennai diamond-testing laboratory: diamond and jewellery certification and sealing services, plus an online page where customers verify a certificate. The founders say clients find it professional and trustworthy.",
    metric: "Online report verification",
    tags: ["React", "TypeScript", "Vite", "Vercel"],
  },
  {
    name: "Sipurway",
    url: "https://www.sipurway.com/",
    domain: "sipurway.com",
    category: "Wealth management",
    period: "2026",
    image: sipurwayShot,
    description:
      "Site for a mutual-fund and wealth advisory with 500+ clients in 27+ cities. Includes five investment calculators (SIP, STP, SWP, lump sum, step-up SIP), a 10-question investor risk-profile quiz that emails a report, service pages and a blog.",
    metric: "5 investment calculators",
    tags: ["React", "Vite", "Calculators", "SEO"],
  },
  {
    name: "Aranya's Library",
    url: "https://aranyas-library.vercel.app/",
    domain: "aranyas-library.vercel.app",
    category: "Personal library app",
    period: "2025 – 2026",
    image: aranyaShot,
    imageLight: aranyaShotLight,
    description:
      "A home-library app: scan a barcode or type an ISBN and it searches Google Books, Open Library and the Library of Congress at once. Add books by hand with OCR from the blurb, sort them onto shelves, track copies and share a shelf with a public link.",
    metric: "3 catalogues, one search",
    tags: ["Next.js", "FastAPI", "MongoDB", "Flutter", "OCR"],
  },
];

export const education = [
  {
    degree: "B.Tech, Artificial Intelligence & Data Science",
    school: "Rajalakshmi Engineering College",
    period: "2023 – 2027",
    detail: "CGPA 8.6 / 10",
  },
  {
    degree: "Senior Secondary (Science & Mathematics)",
    school: "Sherwood Hall Senior Secondary School",
    period: "Class of 2023",
    detail: "",
  },
];

export const leadership = [
  { role: "Tech-Ops", org: "Google Developer Groups (GDG)", detail: "Led technical workshops, mentored junior developers and organised coding competitions" },
  { role: "App Development Lead", org: "Intellexa Club", detail: "Led app development; coordinated and hosted 4+ events" },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  period?: string;
  featured?: boolean;
  badge?: string;
  cover: string;
  description: string;
  highlights: string[];
  metrics?: { value: string; label: string }[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "classtrack",
    title: "ClassTrack",
    tagline: "The campus platform that won Smart India Hackathon 2024, now usable by AI assistants",
    period: "2024 – present",
    featured: true,
    badge: "SIH 2024 Winner",
    cover: classtrackCover,
    description:
      "A campus-management platform that replaces roll calls with face-recognition attendance from classroom cameras, measures engagement with computer vision and gives students, staff and admins one place for academics, safety and resources. After winning SIH, we opened the whole platform to Claude, ChatGPT and other assistants through a secure MCP server.",
    highlights: [
      "Face-recognition attendance (InsightFace + OpenCV) that identifies a full class of ~30 students from a single camera frame, enrolled from one ID-card photo each: 99% accurate and running for 200+ students",
      "MCP server exposing 46 role-filtered tools over OAuth 2.1 + PKCE: assistants act as the signed-in user, never see a password, and every call is audited",
      "Gemini-powered study assistant that answers from course PDFs (RAG) and suggests videos, plus AI summaries of anonymous course feedback for staff",
      "YOLO engagement monitoring streamed to staff and admin dashboards, panic-button alerts over Firebase push, and the whole UI available in Indian languages",
      "One Django REST API behind a React web app and a Flutter mobile app, covered by 71 automated tests including 38 security regressions",
    ],
    metrics: [
      { value: "99%", label: "attendance accuracy" },
      { value: "200+", label: "students on auto-attendance" },
      { value: "46", label: "MCP tools for AI agents" },
    ],
    tags: ["Django REST", "React", "Flutter", "FastMCP", "OAuth 2.1", "InsightFace", "YOLO", "Gemini RAG"],
    githubUrl: "https://github.com/Daksh-K-11/Classtrack-MCP",
  },
  {
    slug: "inventory-agents",
    title: "AI Inventory Platform",
    tagline: "Multi-branch inventory that Claude can run from a single prompt",
    period: "Dec 2024 – 2026",
    featured: true,
    cover: inventoryCover,
    description:
      "A QR-driven, multi-branch inventory and production platform with an MCP server on top, so Claude can create products, move stock between branches or run forecasts in one request. Behind it, eight specialised AI agents forecast demand, choose suppliers, draft purchase orders and flag anomalies.",
    highlights: [
      "MCP server with Claude as the client: a multi-step job such as \"transfer 40 units to Bengaluru and reorder if we drop below safety stock\" becomes one prompt",
      "8 cooperating agents for monitoring, production planning, demand forecasting, supplier intelligence, warehouse optimisation, maintenance, anomaly detection and cost optimisation",
      "RAG layer over live stock data for plain-English questions, and ARIMA sales forecasting that drives replenishment and employee shift auto-scheduling",
      "QR tracking across stage-based zones and branches, role-based access and purchase-order approval workflows on a Django REST back end with a Flutter app",
    ],
    metrics: [
      { value: "1,000+", label: "products tracked" },
      { value: "8", label: "cooperating AI agents" },
      { value: "1", label: "prompt per multi-step task" },
    ],
    tags: ["MCP", "Claude", "Multi-Agent AI", "RAG", "ARIMA", "Django REST", "Flutter", "PostgreSQL"],
    githubUrl: "https://github.com/Daksh-K-11/Inventory-Management-System",
  },
  {
    slug: "aerosense",
    title: "AeroSense DL",
    tagline: "Deep learning that forecasts air quality 24 hours ahead",
    period: "Final-year project · 2026",
    featured: true,
    cover: aerosenseCover,
    description:
      "Forecasts the CPCB Air Quality Index 1–24 hours ahead from a five-station campus IoT sensor network. Built to stay accurate when cheap sensors drift, spike or drop out, and tested on a full unseen year.",
    highlights: [
      "LSTM, BiLSTM + temporal attention and Transformer models, combined with LightGBM in a hybrid ensemble with 90% conformal uncertainty intervals",
      "Leak-free pipeline with spike filtering, stuck-sensor detection and causal imputation over 87,720 hourly records",
      "Failure-mode analysis across 4,600+ injected sensor faults (noise, drift, outages, humidity bias), with robustness proven by ablation",
      "Physics-informed digital twin of a Chennai campus network, plus an interactive forecasting dashboard",
    ],
    metrics: [
      { value: "24h", label: "forecast horizon" },
      { value: "87.7k", label: "hourly records" },
      { value: "4.6k+", label: "faults stress-tested" },
    ],
    tags: ["PyTorch", "LSTM", "Transformer", "LightGBM", "Time Series", "IoT"],
    githubUrl: "https://github.com/Daksh-K-11/AeroSense-DL",
  },
  {
    slug: "citadel",
    title: "Citadel",
    tagline: "A zero-knowledge, end-to-end encrypted password manager",
    period: "2026",
    featured: true,
    cover: citadelCover,
    description:
      "A Flutter password and secrets manager inspired by Bitwarden's feature set, with its own architecture and design. Everything is encrypted on the device before it syncs, so the server never sees a secret.",
    highlights: [
      "Zero-knowledge crypto: Argon2id key derivation, a random vault key and per-record XChaCha20-Poly1305 with AAD binding (libsodium only)",
      "Local-first SQLCipher store with conflict-aware encrypted sync over Firestore and attachments on Cloudflare R2",
      "Built-in TOTP authenticator, password/passphrase generators and a security dashboard with HIBP k-anonymity breach checks",
      "15 item types, hardware-bound biometric unlock, clipboard auto-clear, screenshot blocking and Bitwarden import",
    ],
    metrics: [
      { value: "0", label: "secrets the server sees" },
      { value: "15", label: "vault item types" },
      { value: "E2EE", label: "local-first sync" },
    ],
    tags: ["Flutter", "Dart", "libsodium", "SQLCipher", "Firestore", "Cloudflare R2"],
    githubUrl: "https://github.com/Daksh-K-11/Bitwarden-Clone",
  },
  {
    slug: "geo-alarm",
    title: "Geo Alarm",
    tagline: "An alarm for places, not times",
    cover: geoAlarmCover,
    description:
      "Fall asleep on the train and wake up at your stop. Location is checked on the phone and never leaves it; alarms ring offline, and tracking tightens from rare checks to GPS every few seconds as you get close, to save battery.",
    highlights: [],
    tags: ["Flutter", "Dart", "Android", "GPS", "182 tests"],
    githubUrl: "https://github.com/Daksh-K-11/Geo-Alarm",
  },
  {
    slug: "smart-parking",
    title: "Smart Parking System",
    tagline: "Computer vision that finds you a parking spot",
    cover: parkingCover,
    description:
      "Real-time parking management with computer vision: detects free spots, guides drivers to them and reports occupancy analytics.",
    highlights: [],
    tags: ["Flutter", "OpenCV", "Django", "Computer Vision"],
    githubUrl: "https://github.com/Daksh-K-11/Smart-Parking-System",
  },
  {
    slug: "plant-disease",
    title: "Plant Disease Detection",
    tagline: "Deep learning diagnosis for smart agriculture",
    cover: plantCover,
    description:
      "CNN-based classifier that diagnoses plant diseases across 10+ crops from a single photo, at over 90% accuracy.",
    highlights: [],
    tags: ["Python", "TensorFlow", "CNN", "Transfer Learning"],
    githubUrl: "https://github.com/Daksh-K-11/Plant-Disease-Detection",
  },
  {
    slug: "spotify-clone",
    title: "Music Streaming App",
    tagline: "A full-stack Spotify-style streaming app",
    cover: musicCover,
    description:
      "Music streaming app with playlists, a complete player and responsive UI, built on a clean MVVM architecture with a FastAPI + PostgreSQL backend.",
    highlights: [],
    tags: ["Flutter", "Riverpod", "FastAPI", "PostgreSQL", "MVVM"],
    githubUrl: "https://github.com/Daksh-K-11/Spotify-Clone",
  },
];

export type Achievement = {
  title: string;
  event: string;
  result: string;
  description: string;
  year: string;
  prize?: string;
  scale?: string;
  image: string;
  imagePosition?: string;
  url: string;
  flagship?: boolean;
};

export const achievements: Achievement[] = [
  {
    title: "Smart India Hackathon 2024",
    event: "Smart India Hackathon · Software Edition",
    result: "National Winner",
    description:
      "Won the Government of India's national hackathon with ClassTrack, our AI campus platform, beating 500+ teams nationwide at the grand finale (11–12 Dec 2024).",
    year: "2024",
    prize: "₹1,00,000",
    scale: "500+ teams nationwide",
    image: sihImg,
    imagePosition: "50% 58%",
    url: "https://www.linkedin.com/posts/daksh-khinvasara_im-overjoyed-to-announce-that-my-team-and-activity-7274033261922689024-2mZE",
    flagship: true,
  },
  {
    title: "Hackmageddon",
    event: "Rajalakshmi Engineering College · 24-hour hackathon",
    result: "1st Place",
    description: "Took first place in a 24-hour hackathon against 300+ teams.",
    year: "2024",
    prize: "₹10,000",
    scale: "300+ teams",
    image: hackmageddonImg,
    imagePosition: "50% 45%",
    url: "https://www.linkedin.com/posts/daksh-khinvasara_over-the-moon-to-share-that-our-team-emerged-activity-7229462130331111424-MQIK",
  },
  {
    title: "Codeathon 2.0",
    event: "Prathyusha Engineering College",
    result: "1st Place",
    description: "Won first place among 50+ colleges in my first year of college.",
    year: "2023",
    prize: "₹10,000",
    scale: "50+ colleges",
    image: codeathon2Img,
    url: "https://www.linkedin.com/posts/daksh-khinvasara_hey-everyone-we-participated-and-won-1st-activity-7177611814526988288-aDIo",
  },
  {
    title: "Conocithon 3.0",
    event: "St. Joseph's College",
    result: "3rd Place",
    description: "Placed third against 100+ teams with an innovative technical solution.",
    year: "2024",
    scale: "100+ teams",
    image: conocithonImg,
    url: "https://www.linkedin.com/posts/daksh-khinvasara_proud-to-announce-that-we-secured-3rd-place-activity-7240702183199928321-ZJ1M",
  },
  {
    title: "Codeathon 3.0",
    event: "Park College of Engineering, Coimbatore",
    result: "Special Prize",
    description: "Placed 4th of 600+ teams statewide and won a special prize for project innovation.",
    year: "2025",
    scale: "600+ teams statewide",
    image: codeathon3Img,
    url: "https://www.linkedin.com/posts/daksh-khinvasara_exactly-a-year-ago-this-very-hackathon-marked-activity-7311731362938376192-l0hm",
  },
];

export const skillGroups = [
  {
    title: "AI & Machine Learning",
    blurb: "From classical ML to deep nets in production",
    skills: ["TensorFlow", "PyTorch", "scikit-learn", "LSTM / Transformers", "CNN", "LightGBM", "ARIMA", "Time-Series Forecasting"],
  },
  {
    title: "Computer Vision",
    blurb: "Real-time detection & recognition",
    skills: ["OpenCV", "YOLOv8", "InsightFace", "Face Recognition"],
  },
  {
    title: "GenAI & Agents",
    blurb: "LLM apps that do real work",
    skills: ["LLMs", "RAG", "MCP Servers", "FastMCP", "Claude", "Multi-Agent Systems", "Vector Databases", "Gemini API"],
  },
  {
    title: "App & Web",
    blurb: "Cross-platform apps and fast web front-ends",
    skills: ["Flutter", "Dart", "React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend & Data",
    blurb: "APIs and data layers that scale",
    skills: ["FastAPI", "Django REST", "Flask", "OAuth 2.1 / JWT", "Firebase", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "Languages & Tools",
    blurb: "Daily drivers",
    skills: ["Python", "Java", "C++", "JavaScript", "Git", "Docker", "Google Cloud", "Selenium", "Pandas", "NumPy", "Kite Connect", "Algo Trading"],
  },
];

export const testimonials = [
  {
    name: "Ravit Jain",
    role: "Founder & CEO, The Ravit Show",
    initials: "RJ",
    highlight: "always comes prepared with thoughtful ideas",
    text: "Working with Daksh was an absolute pleasure. He's proactive, solution-oriented, and always comes prepared with thoughtful ideas instead of just highlighting problems. What I appreciated most was his willingness to go the extra mile and experiment to see what truly works. I'm extremely happy with the outcome and would highly recommend him.",
  },
  {
    name: "Prince Jain",
    role: "Co-Founder, JP Diamond Labs",
    initials: "PJ",
    highlight: "exceeded our expectations",
    text: "From the moment our website launched, clients have remarked on how professional and trustworthy it feels. Daksh created a clear, elegant layout with detailed, easy-to-understand information. He exceeded our expectations, and we are truly delighted with the outcome.",
  },
  {
    name: "Cyril Praveen",
    role: "ERP & Process Optimization Specialist",
    initials: "CP",
    highlight: "genuinely takes ownership",
    text: "Working with Daksh was a great experience. He quickly understood our startup's needs and delivered a solution that fit perfectly. What really stood out was the speed and quality of his execution. He's proactive, adaptable, and genuinely takes ownership. The quality he delivers at his stage is impressive, and I'd happily work with him again.",
  },
];

export const services = [
  {
    title: "AI & ML Solutions",
    description: "Computer vision, predictive models and LLM/RAG features, taken from prototype to production.",
  },
  {
    title: "AI Agents & Automation",
    description: "Multi-agent systems and workflow automation that take repetitive operational work off your team.",
  },
  {
    title: "Mobile Apps",
    description: "Polished cross-platform Flutter apps for iOS and Android from a single codebase.",
  },
  {
    title: "Web Applications",
    description: "Fast, responsive React and Next.js sites and dashboards that make your brand look its best.",
  },
  {
    title: "Backend & APIs",
    description: "Robust REST APIs and data layers with FastAPI, Django and PostgreSQL.",
  },
  {
    title: "Data & Forecasting",
    description: "Turning raw data into insights, dashboards and forecasting models you can act on.",
  },
];

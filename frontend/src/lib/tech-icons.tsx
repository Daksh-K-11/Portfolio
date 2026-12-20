import type { IconType } from "react-icons";
import {
  SiFlutter, SiDart, SiReact, SiNextdotjs, SiTailwindcss, SiTypescript, SiFastapi, SiDjango, SiFlask,
  SiFirebase, SiPostgresql, SiMysql, SiMongodb, SiSqlite, SiPython, SiJavascript, SiCplusplus,
  SiTensorflow, SiPytorch, SiScikitlearn, SiOpencv, SiPandas, SiNumpy, SiDocker, SiGit, SiGooglecloud,
  SiSelenium, SiGooglegemini, SiClaude, SiZerodha,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import {
  Bot, Brain, CandlestickChart, Network, ScanFace, Eye, Layers, KeyRound, Database, LineChart, Sparkles, Boxes, Plug, TreePine,
} from "lucide-react";

type Entry = { icon: IconType | React.ComponentType<{ className?: string }>; color?: string };

/** Brand icon + brand colour for each skill name used in profile.ts. */
export const techIcons: Record<string, Entry> = {
  Flutter: { icon: SiFlutter, color: "#54C5F8" },
  Dart: { icon: SiDart, color: "#0FB6D6" },
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38BDF8" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  "Django REST": { icon: SiDjango, color: "#2BA977" },
  Django: { icon: SiDjango, color: "#2BA977" },
  Flask: { icon: SiFlask },
  Firebase: { icon: SiFirebase, color: "#FFCA28" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  SQLite: { icon: SiSqlite, color: "#5BA4D6" },
  Python: { icon: SiPython, color: "#FFD43B" },
  Java: { icon: FaJava, color: "#F89820" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  "C++": { icon: SiCplusplus, color: "#659AD2" },
  TensorFlow: { icon: SiTensorflow, color: "#FF8F00" },
  PyTorch: { icon: SiPytorch, color: "#EE4C2C" },
  "scikit-learn": { icon: SiScikitlearn, color: "#F7931E" },
  OpenCV: { icon: SiOpencv, color: "#5C3EE8" },
  Pandas: { icon: SiPandas, color: "#8B7CF6" },
  NumPy: { icon: SiNumpy, color: "#4DABCF" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  Git: { icon: SiGit, color: "#F05032" },
  "Google Cloud": { icon: SiGooglecloud, color: "#4285F4" },
  Selenium: { icon: SiSelenium, color: "#43B02A" },
  "Gemini API": { icon: SiGooglegemini, color: "#8E75F0" },
  "YOLOv8": { icon: ScanFace },
  InsightFace: { icon: ScanFace },
  "Face Recognition": { icon: Eye },
  LLMs: { icon: Sparkles },
  RAG: { icon: Database },
  "MCP Servers": { icon: Plug },
  "Multi-Agent Systems": { icon: Bot },
  "Vector Databases": { icon: Boxes },
  "LSTM / Transformers": { icon: Network },
  CNN: { icon: Layers },
  LightGBM: { icon: TreePine },
  "Time-Series Forecasting": { icon: LineChart },
  "OAuth 2.1 / JWT": { icon: KeyRound },
  Claude: { icon: SiClaude, color: "#D97757" },
  FastMCP: { icon: Plug },
  ARIMA: { icon: LineChart },
  "Kite Connect": { icon: SiZerodha, color: "#387ED1" },
  "Algo Trading": { icon: CandlestickChart },
};

export const fallbackIcon = Brain;

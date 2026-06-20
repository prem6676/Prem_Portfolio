import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb,
  SiPython, SiFastapi, SiTypescript,
} from "react-icons/si";
import { TbBrain, TbMicrophone } from "react-icons/tb";

// ── Small icon-tag mapping so the stack chips can carry real logos ──
const stackIcon: Record<string, JSX.Element> = {
  "React": <SiReact />,
  "React.js": <SiReact />,
  "Node.js": <SiNodedotjs />,
  "Express": <SiExpress />,
  "MongoDB": <SiMongodb />,
  "Python": <SiPython />,
  "FastAPI": <SiFastapi />,
  "TypeScript": <SiTypescript />,
  "Gemini API": <TbBrain />,
  "Speech Recognition": <TbMicrophone />,
};

interface Project {
  title: string;
  description: string;
  bullets?: string[];
  stack: string[];
  links: { demo?: string; github?: string };
  accent: string;       // gradient classes for the top bar / glow
  accentHex: string;    // raw hex used for icon glow
  visual: "recipe" | "mlsuccess" | "voiceai" | "portfolio";
}

const projects: Project[] = [
  {
    title: "Recipe Sharing MERN Application",
    description:
      "Full-stack recipe platform with user authentication, CRUD operations, and image upload capabilities.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    links: { demo: "#", github: "https://github.com/prem6676/Recipe-sharing" },
    accentHex: "#22d3ee",
    visual: "recipe",
  },
  {
    title: "ML Driven System for Student Success & Opportunity Mapping",
    description:
      "Machine learning model predicting student academic performance with 92% accuracy, surfacing personalized opportunity recommendations from historical data.",
    stack: ["Python", "LLMs", "NLP", "MongoDB", "FastAPI"],
    links: { demo: "https://student-success-project.vercel.app", github: "https://github.com/prem6676/Student_Success_Project" },
    accent: "from-purple-500 to-indigo-400",
    accentHex: "#a78bfa",
    visual: "mlsuccess",
  },
  {
    title: "DevVoice AI — Agentic Voice Automation Platform",
    description:
      "AI-powered voice agent that understands natural language commands and autonomously performs browser-based automation tasks.",
    bullets: [
      "Designed an agentic workflow combining speech recognition, intent analysis, decision-making, and real-time task execution for hands-free productivity.",
      "Built a scalable React.js and FastAPI architecture with intelligent command orchestration, enabling voice-driven web navigation, search, and workflow automation.",
    ],
    stack: ["React.js", "FastAPI", "Python", "Gemini API", "Speech Recognition"],
    links: { github: "#" },
    accent: "from-emerald-500 to-teal-400",
    accentHex: "#34d399",
    visual: "voiceai",
  },
  {
    title: "Portfolio Website",
    description:
      "This very portfolio — built with React, TypeScript, GSAP, and Framer Motion with immersive scroll-driven effects.",
    stack: ["React", "TypeScript", "GSAP", "Framer Motion"],
    links: { demo: "#" },
    accent: "from-primary to-yellow-400",
    accentHex: "#f97316",
    visual: "portfolio",
  },
];

// ── Procedural "preview" visuals per project (no external images needed) ──
function ProjectVisual({ kind, accentHex }: { kind: Project["visual"]; accentHex: string }) {
  if (kind === "recipe") {
    const dishes = [
      { icon: "🍝", name: "Creamy Alfredo Pasta", time: "25 min", tag: "Italian" },
      { icon: "🥗", name: "Garden Fresh Salad", time: "10 min", tag: "Healthy" },
      { icon: "🍛", name: "Spiced Veg Biryani", time: "40 min", tag: "Indian" },
    ];
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden px-6 py-5">
        {/* Stacked cards — back two peek out behind the front card */}
        <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: 600 }}>
          {dishes.map((d, i) => {
            const depth = dishes.length - 1 - i; // 0 = front-most
            return (
              <motion.div
                key={d.name}
                className="absolute rounded-xl overflow-hidden flex flex-col justify-end"
                style={{
                  width: "72%",
                  height: "78%",
                  background: `linear-gradient(160deg, ${accentHex}30, rgba(8,10,26,0.85))`,
                  border: `1px solid ${accentHex}50`,
                  boxShadow: depth === 0 ? `0 16px 40px rgba(0,0,0,0.45)` : "none",
                  zIndex: 10 - depth,
                }}
                initial={{
                  opacity: 0,
                  y: 18,
                  x: depth * 14 - 14,
                  rotate: depth === 0 ? 0 : depth * 4 - 4,
                  scale: 1 - depth * 0.06,
                }}
                whileInView={{
                  opacity: depth === 0 ? 1 : 0.55,
                  y: 0,
                  x: depth * 14 - 14,
                  rotate: depth === 0 ? 0 : depth * 5 - 5,
                  scale: 1 - depth * 0.07,
                }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={depth === 0 ? { y: -4, scale: 1.01 } : {}}
              >
                {/* "Photo" area with floating emoji */}
                <div className="relative flex-1 flex items-center justify-center">
                  <motion.span
                    style={{ fontSize: "2.6rem", filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.4))" }}
                    animate={depth === 0 ? { y: [0, -6, 0] } : {}}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {d.icon}
                  </motion.span>
                  {depth === 0 && (
                    <motion.span
                      className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[8px] font-mono"
                      style={{ background: `${accentHex}2a`, color: accentHex, border: `1px solid ${accentHex}60` }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                    >
                      {d.tag}
                    </motion.span>
                  )}
                </div>

                {/* Info footer — only crisp on the front card */}
                {depth === 0 && (
                  <div
                    className="px-3 py-2.5"
                    style={{ background: "rgba(8,10,26,0.85)", borderTop: `1px solid ${accentHex}30` }}
                  >
                    <p className="text-[10.5px] font-semibold text-white/90 truncate">{d.name}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-[8px] text-white/45">⏱ {d.time}</span>
                      <span className="ml-auto flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, si) => (
                          <span key={si} style={{ fontSize: "6px", color: si < 4 ? "#fbbf24" : "rgba(255,255,255,0.15)" }}>★</span>
                        ))}
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Live "uploading" pill, top-left */}
        <motion.div
          className="absolute top-4 left-5 flex items-center gap-1.5 px-2 py-1 rounded-full"
          style={{ background: "rgba(8,10,26,0.85)", border: `1px solid ${accentHex}40` }}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "#34d399" }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <span className="text-[8px] font-mono text-white/55">user_uploaded.jpg</span>
        </motion.div>
      </div>
    );
  }


  if (kind === "mlsuccess") {
    // Donut segments (mimics "Skill Distribution": Aptitude / Communication / Problem Solving / Technical)
    const segments = [
      { value: 35, color: accentHex },
      { value: 20, color: "#60a5fa" },
      { value: 25, color: "#34d399" },
      { value: 20, color: "#fbbf24" },
    ];
    const r = 22;
    const circumference = 2 * Math.PI * r;
    let acc = 0;

    // Line trend points (mimics "Performance Trend")
    const points = [4, 10, 22, 30, 26, 18, 9];
    const w = 100, h = 34;
    const stepX = w / (points.length - 1);
    const path = points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${i * stepX} ${h - (p / 30) * h}`)
      .join(" ");

    return (
      <div className="relative w-full h-full flex items-center gap-3 px-6 py-5 overflow-hidden">
        {/* ── Donut: Skill distribution ── */}
        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <motion.div
            className="relative"
            style={{ width: 78, height: 78 }}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <svg width="78" height="78" viewBox="0 0 56 56" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="9" />
              {segments.map((seg, i) => {
                const segLen = (seg.value / 100) * circumference;
                const offset = circumference - acc;
                acc += segLen;
                return (
                  <motion.circle
                    key={i}
                    cx="28" cy="28" r={r} fill="none"
                    stroke={seg.color} strokeWidth="9"
                    strokeDasharray={`${segLen} ${circumference - segLen}`}
                    initial={{ strokeDashoffset: circumference, opacity: 0 }}
                    whileInView={{ strokeDashoffset: offset, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.1, ease: "easeOut" }}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[13px] font-bold font-mono" style={{ color: accentHex }}>92%</span>
            </div>
          </motion.div>

          {/* legend dots */}
          <div className="flex flex-wrap justify-center gap-x-2 gap-y-0.5" style={{ width: 90 }}>
            {[
              { l: "Aptitude", c: accentHex },
              { l: "Comm.", c: "#60a5fa" },
              { l: "Solving", c: "#34d399" },
              { l: "Tech", c: "#fbbf24" },
            ].map((leg) => (
              <span key={leg.l} className="flex items-center gap-1 text-[7px] text-white/45">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: leg.c }} />
                {leg.l}
              </span>
            ))}
          </div>
        </div>

        {/* ── Line chart: performance trend ── */}
        <div className="flex-1 h-full flex flex-col justify-center gap-2 min-w-0">
          <span className="text-[8.5px] font-mono uppercase tracking-wider text-white/40">
            Performance Trend
          </span>
          <motion.svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full"
            style={{ height: 56 }}
            preserveAspectRatio="none"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {/* gridlines */}
            {[0, 0.5, 1].map((t, i) => (
              <line
                key={i}
                x1="0" x2={w} y1={h * t} y2={h * t}
                stroke="rgba(255,255,255,0.06)" strokeWidth="0.5"
              />
            ))}
            {/* area fill */}
            <motion.path
              d={`${path} L ${w} ${h} L 0 ${h} Z`}
              fill={`${accentHex}1a`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
            />
            {/* line */}
            <motion.path
              d={path}
              fill="none"
              stroke={accentHex}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.35, ease: "easeOut" }}
            />
            {/* points */}
            {points.map((p, i) => (
              <motion.circle
                key={i}
                cx={i * stepX} cy={h - (p / 30) * h} r="1.6"
                fill={accentHex}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.08 }}
              />
            ))}
          </motion.svg>
        </div>
      </div>
    );
  }

  if (kind === "voiceai") {
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <div className="flex items-end gap-1.5 h-16">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              className="w-1.5 rounded-full"
              style={{ background: accentHex }}
              animate={{ height: [8, 6 + ((i * 37) % 48), 8] }}
              transition={{
                duration: 1.1 + (i % 5) * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.05,
              }}
            />
          ))}
        </div>
        <motion.div
          className="absolute w-20 h-20 rounded-full"
          style={{ border: `1px solid ${accentHex}55` }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute w-12 h-12 rounded-full flex items-center justify-center"
          style={{ background: `${accentHex}22`, border: `1px solid ${accentHex}` }}
        >
          <TbMicrophone size={18} color={accentHex} />
        </div>
      </div>
    );
  }

  // portfolio
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Fake browser/editor chrome */}
      <div
        className="absolute top-3 left-5 right-5 flex items-center gap-1.5 px-2.5 py-1.5 rounded-t-md"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <span className="w-2 h-2 rounded-full bg-red-400/70" />
        <span className="w-2 h-2 rounded-full bg-yellow-400/70" />
        <span className="w-2 h-2 rounded-full bg-green-400/70" />
        <span className="ml-2 text-[8px] font-mono text-white/35">Hero.tsx</span>
      </div>

      <div
        className="absolute left-5 right-5 top-[34px] bottom-3 rounded-b-md px-4 py-3 font-mono text-[9.5px] leading-relaxed overflow-hidden"
        style={{ background: "rgba(8,10,26,0.55)", border: "1px solid rgba(255,255,255,0.06)", borderTop: "none" }}
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {[
            [{ t: "export default function ", c: "#c792ea" }, { t: "Hero", c: "#82aaff" }, { t: "() {", c: "#9aa0c4" }],
            [{ t: "  return ", c: "#c792ea" }, { t: "(", c: "#9aa0c4" }],
            [{ t: "    <motion.section", c: accentHex }],
            [{ t: "      animate", c: "#82aaff" }, { t: "={{ opacity: 1 }}", c: "#9aa0c4" }],
            [{ t: "    >", c: accentHex }],
            [{ t: "      <h1>", c: accentHex }, { t: "Prem Kumar", c: "#c3e88d" }, { t: "</h1>", c: accentHex }],
            [{ t: "    </motion.section>", c: accentHex }],
            [{ t: "  );", c: "#9aa0c4" }],
            [{ t: "}", c: "#9aa0c4" }],
          ].map((line, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0 } }}
              style={{ whiteSpace: "pre" }}
            >
              {line.map((tok, ti) => (
                <span key={ti} style={{ color: tok.c }}>{tok.t}</span>
              ))}
            </motion.div>
          ))}
        </motion.div>

        {/* Blinking cursor at the end */}
        <motion.span
          className="inline-block w-[6px] h-[11px] align-middle ml-0.5"
          style={{ background: accentHex }}
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
        />
      </div>

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -bottom-6 -right-6 w-28 h-28 rounded-full"
        style={{ background: `${accentHex}22`, filter: "blur(28px)" }}
      />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/40 transition-colors duration-500"
    >
      {/* Glow on hover */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(420px circle at var(--mx,50%) var(--my,0%), ${project.accentHex}22, transparent 60%)`,
        }}
        onMouseMove={(e) => {
          const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
          (e.currentTarget as HTMLDivElement).style.setProperty("--mx", `${e.clientX - rect.left}px`);
          (e.currentTarget as HTMLDivElement).style.setProperty("--my", `${e.clientY - rect.top}px`);
        }}
      />

      {/* Top accent bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`} />

      {/* Visual preview area */}
      <div
        className="relative h-44 w-full"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(0,0,0,0.15))" }}
      >
        <ProjectVisual kind={project.visual} accentHex={project.accentHex} />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(to top, ${project.accentHex}14, transparent 60%)`,
          }}
        />
      </div>

      {/* Body */}
      <div className="p-8">
        <h3 className="text-xl md:text-2xl font-bold mb-3 heading-display group-hover:text-primary transition-colors leading-snug">
          {project.title}
        </h3>

        <p className="text-white/70 mb-4 leading-relaxed">{project.description}</p>

        {project.bullets && (
          <ul className="mb-5 space-y-2">
            {project.bullets.map((b, i) => (
              <li key={i} className="flex gap-2 text-sm text-white/60 leading-relaxed">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mb-8">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-white/5 rounded-full text-white/90 border border-white/5"
            >
              {stackIcon[tech] && <span className="text-[11px]">{stackIcon[tech]}</span>}
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-5">
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold text-white hover:text-primary transition-colors"
            >
              <FaExternalLinkAlt size={13} />
              <span>Live Demo</span>
              <FaArrowRight
                size={11}
                className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
              />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-primary transition-colors"
            >
              <FaGithub size={15} /> <span>Source Code</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="projects" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Ambient background glow that drifts with scroll */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -top-40 right-0 w-[480px] h-[480px] rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase mb-3">
            — Things I've built
          </p>
          <h2 className="text-4xl md:text-5xl font-bold heading-display">
            FEATURED <span className="text-primary glow-orange">PROJECTS</span>
          </h2>
          <motion.div
            className="h-1 bg-primary mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
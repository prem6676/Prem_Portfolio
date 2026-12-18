
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaCss3Alt } from "react-icons/fa";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowRight,
  FaShieldAlt,
  FaTasks,
  FaWallet,
  FaUtensils,
  FaBrain,
  FaMicrophone,
  FaChartLine,
} from "react-icons/fa";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPython,
  SiFastapi,
  SiTypescript,
  SiJavascript,
  SiVite,
  SiTailwindcss,
  SiSupabase,
} from "react-icons/si";

// Technology icon mapping
const stackIcon: Record<string, JSX.Element> = {
  React: <SiReact />,
  "React.js": <SiReact />,
  "Node.js": <SiNodedotjs />,
  Express: <SiExpress />,
  MongoDB: <SiMongodb />,
  Python: <SiPython />,
  FastAPI: <SiFastapi />,
  TypeScript: <SiTypescript />,
  JavaScript: <SiJavascript />,
  Vite: <SiVite />,
  "Tailwind CSS": <SiTailwindcss />,
  Supabase: <SiSupabase />,
  CSS: <FaCss3Alt />,
};

interface Project {
  title: string;
  description: string;
  bullets?: string[];
  stack: string[];
  links: {
    demo?: string;
    github?: string;
  };
  accent: string;
  accentHex: string;
  visual:
    | "scamshield"
    | "mlsuccess"
    | "focusboard"
    | "money"
    | "recipe"
    | "voiceai";
}

// Featured projects
const projects: Project[] = [
  {
    title: "ScamShield AI",
    description:
      "AI-powered scam detection application designed to help users identify suspicious messages and potential online threats through intelligent analysis.",
    bullets: [
      "Developed an application focused on identifying potentially fraudulent and suspicious content.",
      "Built a modern interface with a scalable application architecture.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Express",
      "Supabase",
    ],
    links: {
      demo: "https://scam-shield-ai-topaz.vercel.app/",
      github: "https://github.com/prem6676/ScamShield-AI",
    },
    accent: "from-red-500 to-orange-400",
    accentHex: "#fb7185",
    visual: "scamshield",
  },

  {
    title: "ML-Driven System for Student Success & Opportunity Mapping",
    description:
      "AI-driven career preparation platform that helps graduates and job seekers evaluate their skills, analyze resumes, practice interviews, and discover career opportunities.",
    bullets: [
      "Integrated AI-powered skill assessments and mock interviews.",
      "Implemented resume analysis and career preparation features.",
      "Built an end-to-end application using React and FastAPI.",
    ],
    stack: [
      "React",
      "Python",
      "FastAPI",
      "MongoDB",
      "LLMs",
      "REST APIs",
    ],
    links: {
      demo: "https://student-success-project.vercel.app/",
      github:
        "https://github.com/prem6676/Student_Success_Project",
    },
    accent: "from-purple-500 to-indigo-400",
    accentHex: "#a78bfa",
    visual: "mlsuccess",
  },

  {
    title: "FocusBoard",
    description:
      "A productivity and task management dashboard designed to help users organize daily activities, track progress, and manage their workflow efficiently.",
    bullets: [
      "Implemented task creation, editing, deletion, search, and filtering.",
      "Created dashboard statistics, calendar views, and reports.",
      "Designed an interactive and responsive productivity interface.",
    ],
    stack: [
      "React",
      "JavaScript",
      "Vite",
      "CSS",
      "LocalStorage",
    ],
    links: {
      demo: "https://focusboard-flax-pi.vercel.app/",
      github: "https://github.com/prem6676/FocusBoard",
    },
    accent: "from-cyan-500 to-blue-500",
    accentHex: "#22d3ee",
    visual: "focusboard",
  },

  {
    title: "Money Matters",
    description:
      "A personal finance tracking application that provides an overview of income, expenses, and transaction activity through an interactive dashboard.",
    bullets: [
      "Displays total credited amounts, debited amounts, and recent transactions.",
      "Includes financial activity charts and dated transaction creation.",
      "Provides separate sections to view credit and debit transactions.",
      "Built as a frontend application without database integration.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
    ],
    links: {
      demo: "https://money-matters-lime.vercel.app/",
      github: "https://github.com/prem6676/Money-Matters",
    },
    accent: "from-emerald-500 to-teal-400",
    accentHex: "#34d399",
    visual: "money",
  },

  {
    title: "Recipe Sharing MERN Application",
    description:
      "Full-stack recipe sharing platform with user authentication, CRUD operations, and image upload capabilities.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    links: {
      github: "https://github.com/prem6676/Recipe-sharing",
    },
    accent: "from-orange-500 to-amber-400",
    accentHex: "#fbbf24",
    visual: "recipe",
  },

  {
    title: "DevVoice AI — Agentic Voice Automation Platform",
    description:
      "An AI-powered voice automation project concept designed to execute browser-based tasks using natural language commands.",
    bullets: [
      "Designed a voice-driven workflow combining speech recognition, intent analysis, and task execution.",
      "Planned a React and FastAPI architecture for voice-based automation.",
    ],
    stack: [
      "React",
      "FastAPI",
      "Python",
      "Gemini API",
      "Speech Recognition",
    ],
    links: {},
    accent: "from-pink-500 to-purple-400",
    accentHex: "#e879f9",
    visual: "voiceai",
  },
];

// Project preview visuals
function ProjectVisual({
  kind,
  accentHex,
}: {
  kind: Project["visual"];
  accentHex: string;
}) {
  const visuals = {
    scamshield: {
      icon: <FaShieldAlt size={35} />,
      title: "SCAM DETECTION",
      subtitle: "Security Analysis",
      labels: ["Threat Detection", "AI Analysis", "Protection"],
    },
    mlsuccess: {
      icon: <FaBrain size={35} />,
      title: "AI CAREER INSIGHTS",
      subtitle: "Skill Assessment",
      labels: ["Resume Analysis", "Mock Interviews", "Career Growth"],
    },
    focusboard: {
      icon: <FaTasks size={35} />,
      title: "FOCUSBOARD",
      subtitle: "Productivity Dashboard",
      labels: ["My Tasks", "Progress Tracking", "Reports"],
    },
    money: {
      icon: <FaWallet size={35} />,
      title: "MONEY MATTERS",
      subtitle: "Financial Overview",
      labels: ["Income", "Expenses", "Transactions"],
    },
    recipe: {
      icon: <FaUtensils size={35} />,
      title: "RECIPE SHARING",
      subtitle: "Explore Recipes",
      labels: ["Discover", "Share Recipes", "Favorites"],
    },
    voiceai: {
      icon: <FaMicrophone size={35} />,
      title: "DEVVOICE AI",
      subtitle: "Voice Automation",
      labels: ["Speech Recognition", "AI Commands", "Automation"],
    },
  };

  const data = visuals[kind];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden px-5 py-5">
      {/* Background glow */}
      <motion.div
        className="absolute w-40 h-40 rounded-full blur-[70px]"
        style={{ background: `${accentHex}35` }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Preview dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ y: -4, scale: 1.02 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-[82%] max-w-sm rounded-xl p-4"
        style={{
          background: "rgba(8,10,26,0.88)",
          border: `1px solid ${accentHex}65`,
          boxShadow: `0 12px 35px ${accentHex}15`,
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{
              background: `${accentHex}20`,
              color: accentHex,
              border: `1px solid ${accentHex}50`,
            }}
          >
            {data.icon}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold text-white tracking-wider">
              {data.title}
            </p>
            <p className="text-[9px] text-white/45 mt-1">
              {data.subtitle}
            </p>
          </div>

          <div className="ml-auto">
            <motion.span
              className="block w-2 h-2 rounded-full"
              style={{ background: accentHex }}
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>

        <div className="space-y-2">
          {data.labels.map((label, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="flex items-center gap-2 rounded-lg px-3 py-2"
              style={{
                background: "rgba(255,255,255,0.045)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: accentHex }}
              />
              <span className="text-[10px] text-white/70">
                {label}
              </span>
              <span className="ml-auto text-[9px] text-white/30">
                0{index + 1}
              </span>
            </motion.div>
          ))}
        </div>

        <div
          className="mt-4 h-1 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.08)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: accentHex }}
            initial={{ width: "0%" }}
            whileInView={{ width: "75%" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>
      </motion.div>

      {/* Decorative floating icon */}
      <motion.div
        className="absolute bottom-5 right-5 opacity-30"
        style={{ color: accentHex }}
        animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <FaChartLine size={22} />
      </motion.div>
    </div>
  );
}

// Project Card
function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: (index % 2) * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6 }}
      className="group relative glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-primary/40 transition-colors duration-500"
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(420px circle at var(--mx,50%) var(--my,0%), ${project.accentHex}22, transparent 60%)`,
        }}
        onMouseMove={(e) => {
          const rect = (
            e.currentTarget as HTMLDivElement
          ).getBoundingClientRect();

          (e.currentTarget as HTMLDivElement).style.setProperty(
            "--mx",
            `${e.clientX - rect.left}px`
          );

          (e.currentTarget as HTMLDivElement).style.setProperty(
            "--my",
            `${e.clientY - rect.top}px`
          );
        }}
      />

      {/* Gradient top border */}
      <div
        className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`}
      />

      {/* Project visual */}
      <div
        className="relative h-44 w-full"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(0,0,0,0.15))",
        }}
      >
        <ProjectVisual
          kind={project.visual}
          accentHex={project.accentHex}
        />

        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(to top, ${project.accentHex}14, transparent 60%)`,
          }}
        />
      </div>

      {/* Project information */}
      <div className="p-8">
        <h3 className="text-xl md:text-2xl font-bold mb-3 heading-display group-hover:text-primary transition-colors leading-snug">
          {project.title}
        </h3>

        <p className="text-white/70 mb-4 leading-relaxed">
          {project.description}
        </p>

        {project.bullets && (
          <ul className="mb-5 space-y-2">
            {project.bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm text-white/60 leading-relaxed"
              >
                <span className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                {bullet}
              </li>
            ))}
          </ul>
        )}

        {/* Technology stack */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-white/5 rounded-full text-white/90 border border-white/5"
            >
              {stackIcon[tech] && (
                <span className="text-[11px]">
                  {stackIcon[tech]}
                </span>
              )}
              {tech}
            </span>
          ))}
        </div>

        {/* Project links */}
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
              <FaGithub size={15} />
              <span>Source Code</span>
            </a>
          )}

          {!project.links.demo && !project.links.github && (
            <span className="text-xs text-white/40">
              Concept / In Progress
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Projects Section
export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-10%", "10%"]
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -top-40 right-0 w-[480px] h-[480px] rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section heading */}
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
            FEATURED{" "}
            <span className="text-primary glow-orange">
              PROJECTS
            </span>
          </h2>

          <motion.div
            className="h-1 bg-primary mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

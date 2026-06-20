import React from "react";
import { motion } from "framer-motion";
import { FaAward, FaShieldAlt, FaPython, FaJava, FaFileExcel } from "react-icons/fa";
import { TbBolt } from "react-icons/tb";

interface Cert {
  name: string;
  issuer: string;
  date: string;
  link: string;
  icon: JSX.Element;
  accentHex: string;
}

export default function Certifications() {
  const certs: Cert[] = [
    {
      name: "Full Stack Web Development",
      issuer: "Udemy",
      date: "2025",
      link: "https://drive.google.com/file/d/1B6YCBWn37lc7U1RHKsZMV_C2H1SS3k9r/view?usp=sharing",
      icon: <FaAward />,
      accentHex: "#f97316",
    },
    {
      name: "Introduction to Cyber Security",
      issuer: "Cisco",
      date: "2024",
      link: "https://drive.google.com/file/d/1-9NYJZzkG1xqIvqx5Oow6q8BaeDDQP3i/view?usp=sharing",
      icon: <FaShieldAlt />,
      accentHex: "#22d3ee",
    },
    {
      name: "Python Foundation",
      issuer: "Infosys Springboard",
      date: "2025",
      link: "https://drive.google.com/file/d/1lSP-eb1g6aASIHl6EODfwBG45BfracR6/view?usp=sharing",
      icon: <FaPython />,
      accentHex: "#3776AB",
    },
    {
      name: "Core Java",
      issuer: "Internshala",
      date: "2023",
      link: "https://drive.google.com/file/d/1IRVcbmOtkxtNjcOk35C7tnV97BRO5goS/view?usp=sharing",
      icon: <FaJava />,
      accentHex: "#e76f00",
    },
    {
      name: "MS Excel",
      issuer: "GUVI / HCL",
      date: "2025",
      link: "https://drive.google.com/file/d/1na7V84iT-NrzyfeSSDotT8VDcElm4tyj/view?usp=sharing",
      icon: <FaFileExcel />,
      accentHex: "#34d399",
    },
    {
      name: "Vibe Coding",
      issuer: "IBM SkillBuild",
      date: "2026",
      link: "https://drive.google.com/file/d/1y0TdPZuMUWGQEK7vtBsD9iUHwPA2mI_N/view?usp=sharing",
      icon: <TbBolt />,
      accentHex: "#a78bfa",
    },
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -bottom-32 left-0 w-[420px] h-[420px] rounded-full bg-primary/10 blur-[110px]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase mb-3">
            — Credentials & learning
          </p>
          <h2 className="text-4xl md:text-5xl font-bold heading-display">
            <span className="text-primary glow-orange">CERTIFICATIONS</span>
          </h2>
          <motion.div
            className="h-1 bg-primary mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group relative glass-card p-6 rounded-xl overflow-hidden border border-white/10 hover:border-primary/40 transition-colors duration-300"
            >
              {/* Hover glow */}
              <div
                className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(280px circle at 30% 0%, ${cert.accentHex}1f, transparent 65%)`,
                }}
              />

              <div
                className="relative w-12 h-12 rounded-full flex items-center justify-center mb-6 transition-colors"
                style={{ background: `${cert.accentHex}1a` }}
              >
                <span
                  className="text-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{ color: cert.accentHex }}
                >
                  {cert.icon}
                </span>
              </div>

              <h3 className="relative text-xl font-semibold mb-2 leading-tight group-hover:text-primary transition-colors">
                {cert.name}
              </h3>
              <p className="relative text-white/60 text-sm mb-1">{cert.issuer}</p>
              <p className="relative text-white/40 text-xs mb-6">{cert.date}</p>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative text-sm text-primary hover:text-white font-medium transition-colors inline-flex items-center gap-2"
              >
                <span>View Certificate</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
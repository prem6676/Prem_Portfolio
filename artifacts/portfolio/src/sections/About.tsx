import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { SiLeetcode, SiHackerrank } from "react-icons/si";

export default function About() {
  const stats = [
    { value: "15+", label: "Projects Completed" },
    { value: "Java", label: "Programing Language good at" },
    { value: "5+", label: "Certifications" },
    { value: "Artificial Intelligence", label: "specialization" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold heading-display">
                ABOUT <span className="text-primary glow-orange">ME</span>
              </h2>
              <div className="w-20 h-1 bg-primary" />
            </div>

            <p className="text-lg text-white/70 leading-relaxed font-light">
              I'm Prem Kumar,a Computer Science graduate with a strong foundation in Java, JavaScript, React.js, Node.js, and Data Structures & Algorithms. I enjoy building responsive web applications, full-stack solutions, and AI-powered projects that solve real-world problems. Passionate about continuous learning, problem-solving, and software development, I am seeking opportunities to contribute to innovative teams while growing as a developer.
            </p>

            <div className="glass-card p-6 rounded-xl border-l-4 border-l-primary">
              <h3 className="text-xl font-semibold mb-2">Education</h3>
              <p className="text-white/80">Bachelor of Technology (B.Tech)</p>
              <p className="text-primary">Vignan's Lara Institute of Technology and Science (2022–2026)</p>
            </div>

            <div className="flex space-x-4">
              {[
                { Icon: FaGithub, href: "https://github.com/prem6676" },
                { Icon: FaLinkedin, href: "https://www.linkedin.com/in/prem-kumar-kalisetti-61908b27a/" },
                { Icon: SiLeetcode, href: "https://leetcode.com/u/tIy2UVXw9a/" },
                { Icon: SiHackerrank, href: "https://www.hackerrank.com/profile/premkumarkalise1" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all hover:-translate-y-1"
                >
                  <social.Icon className="text-xl" />
                </a>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-primary/50 transition-colors"
              >
                <h4 className="text-4xl md:text-5xl font-bold heading-display mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 group-hover:from-primary group-hover:to-orange-400 transition-all duration-300">
                  {stat.value}
                </h4>
                <p className="text-sm text-white/60 tracking-wider uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}

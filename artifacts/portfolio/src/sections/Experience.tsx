import React from "react";
import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Full Stack Developer Intern",
      company: "Edunet",
      date: "FEB 10 2025 – March 21 2025",
      desc: "During this time, I worked on an exciting MERN Stack web development project – a recipe-sharing platform.Grateful for the guidance and certification provided by Edunet Foundations, EY Global Delivery Services, and AICTE."
    },
    {
      role: "Open Source Contributor",
      company: "GitHub",
      date: "Ongoing",
      desc: "Actively contributing to various open source MERN stack and Python machine learning projects. Reviewing pull requests and writing documentation."
    },
    {
      role: "Google Cloud GenAI",
      company: "SmartBridge",
      date: "Oct 2025 - Dec 2026",
      desc: "During this journey, I explored the fundamentals of Generative AI, learned how cloud technologies support modern AI solutions, and gained hands-on experience that strengthened my understanding of Artificial Intelligence and Machine Learning."
    }
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold heading-display inline-block">
            <span className="text-primary glow-orange">EXPERIENCE</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-4" />
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 transform md:-translate-x-1/2" />

          {experiences.map((exp, idx) => (
            <div key={idx} className={`relative flex flex-col md:flex-row items-start mb-12 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
              
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] md:left-1/2 top-6 w-3 h-3 bg-primary rounded-full transform md:-translate-x-1/2 shadow-[0_0_10px_rgba(255,107,0,0.8)] z-10" />

              {/* Content */}
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`w-full md:w-1/2 pl-8 md:pl-0 ${idx % 2 === 0 ? "md:pl-12" : "md:pr-12 text-left md:text-right"}`}
              >
                <div className="glass-card p-6 rounded-xl hover:border-primary/40 transition-colors">
                  <span className="text-primary text-sm font-medium tracking-wider mb-2 block">{exp.date}</span>
                  <h3 className="text-2xl font-bold heading-display mb-1">{exp.role}</h3>
                  <h4 className="text-lg text-white/80 font-medium mb-4">{exp.company}</h4>
                  <p className="text-white/60 leading-relaxed text-sm">
                    {exp.desc}
                  </p>
                </div>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

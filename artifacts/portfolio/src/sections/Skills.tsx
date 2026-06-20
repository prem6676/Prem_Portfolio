import React from "react";
import { motion } from "framer-motion";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
  SiNodedotjs, SiSpringboot, 
  SiMongodb, SiPostgresql, SiMysql,
  SiPython, SiTensorflow,
  SiDocker, SiGit, SiLinux,
  SiJavascript
} from "react-icons/si";
import { FaJava, FaAws, FaHtml5, FaCss3Alt, FaNodeJs } from "react-icons/fa";

export default function Skills() {
  const categories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", Icon: SiReact },
        { name: "Next.js", Icon: SiNextdotjs },
        { name: "TypeScript", Icon: SiTypescript },
        { name: "HTML5", Icon: FaHtml5 },
        { name: "CSS3", Icon: FaCss3Alt },
        { name: "Tailwind CSS", Icon: SiTailwindcss },
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", Icon: SiNodedotjs },
        { name: "Express.js", Icon: SiNodedotjs },
        { name: "Spring Boot", Icon: SiSpringboot },
        { name: "REST APIs", Icon: SiNodedotjs }, // fallback icon
      ]
    },
    {
      title: "Database",
      skills: [
        { name: "MongoDB", Icon: SiMongodb },
        { name: "PostgreSQL", Icon: SiPostgresql },
        { name: "MySQL", Icon: SiMysql },
      ]
    },
    {
      title: "AI/ML",
      skills: [
        { name: "Python", Icon: SiPython },
        { name: "TensorFlow", Icon: SiTensorflow },
        { name: "Scikit-learn", Icon: SiPython },
        { name: "OpenCV", Icon: SiPython },
        { name: "YOLO", Icon: SiPython }, // fallback
      ]
    },
  
    {
      title: "Languages",
      skills: [
        { name: "Java", Icon: FaJava },
        { name: "Python", Icon: SiPython },
        { name: "JavaScript", Icon: SiJavascript },
        { name: "C++", Icon: SiJavascript },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold heading-display inline-block">
            MY <span className="text-primary glow-orange">SKILLS</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-2xl group"
              style={{ perspective: "1000px" }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-white group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 cursor-default"
                  >
                    <skill.Icon className="text-lg text-primary" />
                    <span className="text-sm font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

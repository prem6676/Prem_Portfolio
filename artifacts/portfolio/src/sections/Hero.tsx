import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion, useScroll, useTransform } from "framer-motion";
import premImage from "/prem-kumar.png";
import { 
  SiReact, SiNodedotjs, SiMongodb, SiPython, 
  SiSpringboot, SiDocker, SiTypescript 
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";

const roles = [
  "Full Stack Developer",
  "AI Enthusiast",
  "MERN Stack Engineer",
  "Machine Learning Developer"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = React.useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const rightSideRef = useRef<HTMLDivElement>(null);

  // Scroll-driven: person fades/shrinks into background as user scrolls
  const { scrollY } = useScroll();
  const personScale = useTransform(scrollY, [0, 600], [1, 0.75]);
  const personOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const personY = useTransform(scrollY, [0, 600], [0, 60]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (nameRef.current) {
        gsap.from(nameRef.current.children, {
          y: 100,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power4.out",
          delay: 2.5,
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Parallax on mouse move — only on the image, subtle
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!rightSideRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 15;
      const y = (e.clientY / window.innerHeight - 0.5) * 15;
      gsap.to(rightSideRef.current, {
        x, y,
        duration: 1.2,
        ease: "power2.out"
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // AI/ML icon (was positioned top: 3%, left: 48% — directly above the
  // person's head) has been removed from this list per request.
  const techCards = [
    { Icon: SiReact,      name: "React",   top: "8%",  left: "5%",  delay: 0   },
    { Icon: SiNodedotjs,  name: "Node.js", top: "18%", left: "78%", delay: 0.2 },
    { Icon: SiMongodb,    name: "MongoDB", top: "48%", left: "2%",  delay: 0.4 },
    { Icon: FaJava,       name: "Java",    top: "68%", left: "82%", delay: 0.6 },
    { Icon: SiPython,     name: "Python",  top: "82%", left: "18%", delay: 0.8 },
    { Icon: FaAws,        name: "AWS",     top: "42%", left: "88%", delay: 1.2 },
    { Icon: SiSpringboot, name: "Spring",  top: "76%", left: "58%", delay: 1.4 },
    { Icon: SiDocker,     name: "Docker",  top: "28%", left: "12%", delay: 1.6 },
    { Icon: SiTypescript, name: "TS",      top: "58%", left: "68%", delay: 1.8 },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      ref={containerRef}
    >
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">

        {/* Left Side */}
        <div className="flex flex-col items-start space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8, duration: 0.5 }}
            className="flex items-center space-x-2 glass px-4 py-2 rounded-full border border-primary/30"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-sm font-medium tracking-wide text-white/90">
              Premium Full Stack Developer
            </span>
          </motion.div>

          <div ref={nameRef} className="flex flex-col heading-display leading-[0.9]">
            <div className="overflow-hidden">
              <h1 className="text-[5rem] sm:text-[7rem] md:text-[8rem] lg:text-[10rem] font-bold text-white tracking-tighter">
                PREM
              </h1>
            </div>
            <div className="overflow-hidden">
              <h1 className="text-[5rem] sm:text-[7rem] md:text-[8rem] lg:text-[10rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400 tracking-tighter">
                KUMAR
              </h1>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
            className="flex flex-col space-y-2"
          >
            <h2 className="text-xl md:text-2xl font-light tracking-widest text-white/80">
              CREATIVE DEVELOPER
            </h2>
            <div className="h-8 overflow-hidden">
              <motion.p
                key={roleIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="text-lg text-primary font-medium"
              >
                {roles[roleIndex]}
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2, duration: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a href="#projects" className="px-8 py-4 bg-primary text-white font-medium rounded-sm hover:bg-orange-600 transition-colors shadow-[0_0_20px_rgba(255,107,0,0.4)] hover:shadow-[0_0_30px_rgba(255,107,0,0.6)]">
              View Projects
            </a>
            {/* Download Resume — now downloads the actual PDF.
                Place Prem_Kumar_Resume.pdf inside your /public folder
                so this path resolves correctly. */}
            <a
              href="/Prem_Kumar_Resume.pdf"
              download="Prem_Kumar_Resume.pdf"
              className="px-8 py-4 border border-white/20 text-white font-medium rounded-sm hover:bg-white/5 transition-colors"
            >
              Download Resume
            </a>
            <a href="#contact" className="px-8 py-4 text-white/70 hover:text-white font-medium flex items-center space-x-2 transition-colors group">
              <span>Hire Me</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </motion.div>
        </div>

        {/* Right Side: Clean person image + floating icons */}
        <div
          className="relative h-[60vh] lg:h-[80vh] flex items-center justify-center w-full"
          ref={rightSideRef}
        >
          {/* Person image — scroll-driven fade/scale into background */}
          <motion.div
            className="relative w-full h-full flex items-end justify-center z-10"
            style={{ scale: personScale, opacity: personOpacity, y: personY }}
          >
            {/* Glow behind person */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-primary/15 blur-[80px] rounded-full pointer-events-none" />

            {/* The person — no box, no border, blends into dark bg */}
            <img
              src={premImage}
              alt="Prem Kumar"
              className="relative z-10 h-full w-auto object-contain object-bottom"
              style={{
                // If your PNG has a white/light background, use mixBlendMode to knock it out
                // If it's already transparent, remove the line below
                mixBlendMode: "lighten",
                filter: "drop-shadow(0 0 40px rgba(255,107,0,0.25))",
              }}
            />
          </motion.div>

          {/* Floating Tech Cards — stay fixed in hero, don't scroll with person */}
          {techCards.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3 + tech.delay, duration: 0.5 }}
              className="absolute glass-card p-3 md:p-4 rounded-xl flex items-center justify-center hover:border-primary/50 transition-colors z-20 animate-float"
              style={{
                top: tech.top,
                left: tech.left,
                animationDelay: `${tech.delay}s`,
              }}
            >
              <tech.Icon className="text-2xl md:text-3xl text-white/80" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50"
      >
        <span className="text-xs tracking-widest uppercase">SCROLL</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-primary animate-[bounce_2s_infinite]" />
        </div>
      </motion.div>
    </section>
  );
}
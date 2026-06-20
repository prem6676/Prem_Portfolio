import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#020202] pt-20 pb-10 border-t border-white/5">
      {/* Animated wave SVG (simple CSS implementation) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180 -translate-y-[99%]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/w3000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[50px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-[#020202]"></path>
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
        <div className="flex space-x-6 mb-8">
          <a href="https://github.com/prem6676" target="_blank" rel="noreferrer" className="text-white/50 hover:text-primary transition-colors text-xl">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/prem-kumar-kalisetti-61908b27a/" target="_blank" rel="noreferrer" className="text-white/50 hover:text-primary transition-colors text-xl">
            <FaLinkedin />
          </a>
         
        </div>
        
        <p className="text-white/40 text-sm mb-8 text-center">
          Crafted with passion by <span className="text-primary font-medium">Prem Kumar</span> © 2026
        </p>

        <button 
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-primary hover:border-primary/50 transition-all hover:-translate-y-2 group"
          aria-label="Back to top"
        >
          <FaArrowUp className="group-hover:animate-bounce" />
        </button>
      </div>
    </footer>
  );
}

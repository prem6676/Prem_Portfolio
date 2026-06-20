import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Loader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Text reveal
      if (textRef.current && textRef.current.children) {
        tl.from(textRef.current.children, {
          y: 50,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
        });
      }

      // Progress bar fill
      tl.to(progressRef.current, {
        scaleX: 1,
        duration: 1.2,
        ease: "power2.inOut",
      }, "-=0.4");

      // Fade out
      tl.to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        delay: 0.2,
        ease: "power2.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const name = "PREM KUMAR";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
    >
      <h1 ref={textRef} className="text-4xl md:text-6xl font-bold heading-display tracking-widest flex mb-8 overflow-hidden">
        {name.split("").map((char, i) => (
          <span key={i} className="inline-block text-white">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>
      
      <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          ref={progressRef}
          className="h-full bg-primary origin-left scale-x-0"
        />
      </div>
    </div>
  );
}

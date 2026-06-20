import React, { useEffect, useRef, useState } from "react";

export default function ScrollFrameBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const [opacity, setOpacity] = useState(0.4); // Subtle, high-end background opacity
  const totalFrames = 76;

  // Preload all animation frames
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const numStr = String(i).padStart(2, '0');
      img.src = `/sequence/frame_${numStr}_delay-0.066s.png`;
      img.onload = () => {
        if (i === frameIndexRef.current) {
          drawFrame();
        }
      };
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;
  }, []);

  const drawFrame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (imagesRef.current.length === totalFrames) {
      const activeImg = imagesRef.current[frameIndexRef.current];
      if (activeImg && activeImg.complete) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const imgWidth = activeImg.width;
        const imgHeight = activeImg.height;
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        const imgRatio = imgWidth / imgHeight;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        // Cover the canvas entirely (equivalent to CSS object-cover)
        if (canvasRatio > imgRatio) {
          drawWidth = canvasWidth;
          drawHeight = canvasWidth / imgRatio;
          offsetX = 0;
          offsetY = (canvasHeight - drawHeight) / 2;
        } else {
          drawWidth = canvasHeight * imgRatio;
          drawHeight = canvasHeight;
          offsetX = (canvasWidth - drawWidth) / 2;
          offsetY = 0;
        }

        ctx.drawImage(activeImg, offsetX, offsetY, drawWidth, drawHeight);
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      canvas.width = window.innerWidth * (window.devicePixelRatio || 1);
      canvas.height = window.innerHeight * (window.devicePixelRatio || 1);
      drawFrame();
    };

    const handleScroll = () => {
      const heroElement = document.getElementById("home");
      const aboutElement = document.getElementById("about");
      if (!heroElement || !aboutElement) return;

      const bottom = aboutElement.offsetTop + aboutElement.offsetHeight;
      const scrollY = window.scrollY;

      // The animation spans from scroll = 0 up to when the About section is fully scrolled past
      const maxScroll = bottom - window.innerHeight;
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      const frameIndex = Math.floor(progress * (totalFrames - 1));

      // Calculate opacity: starts visible at 0.4 and fades to 0 as we scroll past the About section
      let currentOpacity = 0.4;
      if (scrollY > maxScroll) {
        const fadeProgress = Math.min(1, (scrollY - maxScroll) / 300);
        currentOpacity = 0.4 * (1 - fadeProgress);
      } else if (scrollY < 0) {
        currentOpacity = 0.4;
      }
      setOpacity(currentOpacity);

      if (frameIndex !== frameIndexRef.current) {
        frameIndexRef.current = frameIndex;
        drawFrame();
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

 // Change the starting opacity from 0.4 to 0.55 for more presence,
// and add mixBlendMode so dark frame backgrounds don't overpower the site

return (
  <div
    className="fixed inset-0 pointer-events-none transition-opacity duration-300"
    style={{ opacity, zIndex: 0 }}
  >
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ mixBlendMode: "screen" }} // ← KEY: makes black frame bg transparent
    />
  </div>
);
}

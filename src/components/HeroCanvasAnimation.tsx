
"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export const HeroCanvasAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 20,
    restDelta: 0.001
  });

  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setLoadProgress(progress);
      if (progress >= 100) {
        setIsLoading(false);
        clearInterval(interval);
      }
    }, 20);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const render = (progress: number) => {
      // Clear with solid black for better performance than transparent clear
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 0.75;
      
      // Removed expensive shadowBlur for performance
      const baseOpacity = Math.max(0.05, 0.6 - (progress * 0.4));
      ctx.globalAlpha = baseOpacity;
      
      ctx.save();
      // Move and rotate as we scroll
      ctx.translate(centerX, centerY + (progress * 300));
      ctx.rotate(progress * Math.PI * 0.15);

      // --- Optimized Mayura (Peacock Feather) Geometry ---

      // 1. Central Rachis (Spine)
      ctx.beginPath();
      ctx.moveTo(0, 800);
      ctx.lineTo(0, -600);
      ctx.stroke();

      // 2. The Ocellus (Eye) - Concentric Ellipses
      const rings = 6;
      for(let i = 0; i < rings; i++) {
        ctx.beginPath();
        const rx = (30 + i * 25) * (1 + progress * 0.5);
        const ry = (45 + i * 35) * (1 + progress * 0.5);
        ctx.ellipse(0, -400, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 3. Barbs (Individual Strands) - Reduced count for performance
      const barbCount = 60;
      for (let i = 0; i < barbCount; i++) {
        const yPos = -350 + (i * 12);
        const curveIntensity = 180 * Math.sin((i / barbCount) * Math.PI);
        const stretch = 1 + progress * 2;
        
        // Right Side Barbs
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.bezierCurveTo(
          curveIntensity * stretch, yPos - 50, 
          curveIntensity * 1.5 * stretch, yPos - 120, 
          curveIntensity * 2.5 * stretch, yPos - 250
        );
        ctx.stroke();

        // Left Side Barbs
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.bezierCurveTo(
          -curveIntensity * stretch, yPos - 50, 
          -curveIntensity * 1.5 * stretch, yPos - 120, 
          -curveIntensity * 2.5 * stretch, yPos - 250
        );
        ctx.stroke();
      }
      
      ctx.restore();
    };

    const unsubscribe = smoothProgress.on("change", (latest) => {
      render(latest);
    });

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(smoothProgress.get());
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [smoothProgress]);

  // Content transitions mapped to the 4 quadrants of the Shloka
  const step1Opacity = useTransform(smoothProgress, [0, 0.15, 0.2], [0, 1, 0]);
  const step2Opacity = useTransform(smoothProgress, [0.25, 0.4, 0.5], [0, 1, 0]);
  const step3Opacity = useTransform(smoothProgress, [0.55, 0.7, 0.8], [0, 1, 0]);
  const step4Opacity = useTransform(smoothProgress, [0.85, 0.95, 1], [0, 1, 1]);

  return (
    <div ref={containerRef} className="h-full w-full">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full block"
        />

        {isLoading && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black">
            <div className="w-48 h-[1px] bg-white/10 overflow-hidden">
              <motion.div 
                className="h-full bg-white" 
                animate={{ width: `${loadProgress}%` }}
              />
            </div>
            <p className="mt-8 text-[10px] font-mono text-white/40 uppercase tracking-[0.5em]">
              Architecting Wisdom... {loadProgress}%
            </p>
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-6">
          
          <motion.div style={{ opacity: step1Opacity }} className="text-center absolute">
            <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
              Karmanye <br /> <span className="text-white">Vadhikaraste</span>
            </h1>
            <p className="text-xs md:text-sm text-white/40 font-mono uppercase tracking-[0.5em]">
              The right is to action alone.
            </p>
          </motion.div>

          <motion.div style={{ opacity: step2Opacity }} className="text-center absolute">
            <h2 className="text-3xl md:text-6xl font-bold uppercase tracking-tighter mb-4">
              Ma Phaleshu <br /> <span className="text-white">Kada Chana</span>
            </h2>
            <p className="text-xs md:text-sm text-white/40 font-mono uppercase tracking-[0.5em]">
              Never to the fruits of effort.
            </p>
          </motion.div>

          <motion.div style={{ opacity: step3Opacity }} className="text-center absolute">
            <h2 className="text-3xl md:text-6xl font-bold uppercase tracking-tighter mb-4">
              Ma Karma Phala <br /> <span className="text-white">Hetur Bhur</span>
            </h2>
            <p className="text-xs md:text-sm text-white/40 font-mono uppercase tracking-[0.5em]">
              Let not result be the motive.
            </p>
          </motion.div>

          <motion.div style={{ opacity: step4Opacity }} className="text-center absolute">
            <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter text-white mb-6">
              Ma Te Sango <br /> <span className="text-white/20">'Stvakarmani</span>
            </h2>
            <p className="text-xs md:text-sm text-white/40 font-mono uppercase tracking-[0.5em] mb-12">
              Against the attachment to inaction.
            </p>
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="flex justify-center"
            >
              <div className="w-[1px] h-16 bg-white/10" />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

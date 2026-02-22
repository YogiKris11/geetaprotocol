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
    stiffness: 80,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 2;
      setLoadProgress(progress);
      if (progress >= 100) {
        setIsLoading(false);
        clearInterval(interval);
      }
    }, 15);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (progress: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 0.5;
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.1)';
      
      const opacity = Math.max(0.05, 0.7 - progress);
      ctx.globalAlpha = opacity;
      
      ctx.save();
      // Move down slightly as we scroll
      ctx.translate(centerX, centerY + (progress * 200));
      // Rotate the feather
      ctx.rotate(progress * Math.PI * 0.25);

      // --- Peacock Feather (Mayura) Geometry ---

      // 1. Central Rachis (Spine)
      ctx.beginPath();
      ctx.moveTo(0, 600);
      ctx.lineTo(0, -500);
      ctx.stroke();

      // 2. The Ocellus (Eye)
      // We draw several concentric rings that react to progress
      for(let i = 0; i < 8; i++) {
        ctx.beginPath();
        const rx = (40 + i * 22) * (1 + progress * 0.4);
        const ry = (55 + i * 32) * (1 + progress * 0.4);
        ctx.ellipse(0, -350, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        
        // Detailed dots on rings
        if (i % 2 === 0) {
          ctx.fillStyle = '#FFFFFF';
          const dotCount = 12 + i;
          for (let d = 0; d < dotCount; d++) {
            const angle = (d / dotCount) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(Math.cos(angle) * rx, -350 + Math.sin(angle) * ry, 0.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 3. Barbs (Individual Strands)
      const barbCount = 80;
      for (let i = 0; i < barbCount; i++) {
        const yPos = -300 + (i * 10);
        // The barbs grow longer and more curved as we scroll
        const curveIntensity = 150 * Math.sin((i / barbCount) * Math.PI);
        const stretch = 1 + progress * 2.5;
        
        // Right Side Barbs
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.bezierCurveTo(
          curveIntensity * stretch, yPos - 30, 
          curveIntensity * 2 * stretch, yPos - 80, 
          curveIntensity * 3 * stretch, yPos - 150
        );
        ctx.stroke();

        // Left Side Barbs
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.bezierCurveTo(
          -curveIntensity * stretch, yPos - 30, 
          -curveIntensity * 2 * stretch, yPos - 80, 
          -curveIntensity * 3 * stretch, yPos - 150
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

  // 4 Scroll Storytelling Logic
  const step1Opacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const step2Opacity = useTransform(smoothProgress, [0.25, 0.45], [0, 1]);
  const step2ExitOpacity = useTransform(smoothProgress, [0.45, 0.5], [1, 0]);
  
  const step3Opacity = useTransform(smoothProgress, [0.55, 0.75], [0, 1]);
  const step3ExitOpacity = useTransform(smoothProgress, [0.75, 0.8], [1, 0]);
  
  const step4Opacity = useTransform(smoothProgress, [0.85, 1], [0, 1]);

  return (
    <div ref={containerRef} className="h-full w-full">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-bg-primary">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full block"
        />

        {isLoading && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-bg-primary">
            <div className="w-64 h-1 bg-border rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary" 
                animate={{ width: `${loadProgress}%` }}
              />
            </div>
            <p className="mt-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">
              Initializing Sacred Protocol... {loadProgress}%
            </p>
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-6">
          
          {/* Step 1: Action */}
          <motion.div 
            style={{ opacity: step1Opacity }} 
            className="text-center absolute"
          >
            <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tighter glow-text mb-4">
              Karmanye <br /> <span className="text-white">Vadhikaraste</span>
            </h1>
            <p className="text-sm md:text-lg text-muted-foreground font-mono uppercase tracking-[0.4em]">
              Your right is to your duty alone.
            </p>
          </motion.div>

          {/* Step 2: Fruit */}
          <motion.div 
            style={{ opacity: useTransform([step2Opacity, step2ExitOpacity], ([a, b]) => (a as number) * (b as number)) }} 
            className="text-center absolute"
          >
            <h2 className="text-3xl md:text-6xl font-bold uppercase tracking-tighter mb-4">
              Ma Phaleshu <br /> <span className="text-white">Kada Chana</span>
            </h2>
            <p className="text-sm md:text-lg text-muted-foreground font-mono uppercase tracking-[0.4em]">
              Never to the fruits of action.
            </p>
          </motion.div>

          {/* Step 3: Motive */}
          <motion.div 
            style={{ opacity: useTransform([step3Opacity, step3ExitOpacity], ([a, b]) => (a as number) * (b as number)) }} 
            className="text-center absolute"
          >
            <h2 className="text-3xl md:text-6xl font-bold uppercase tracking-tighter mb-4">
              Ma Karma Phala <br /> <span className="text-white">Hetur Bhur</span>
            </h2>
            <p className="text-sm md:text-lg text-muted-foreground font-mono uppercase tracking-[0.4em]">
              Let not the result be your motive.
            </p>
          </motion.div>

          {/* Step 4: Finality */}
          <motion.div 
            style={{ opacity: step4Opacity }} 
            className="text-center absolute"
          >
            <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter text-white mb-6">
              Ma Te Sango <br /> <span className="text-white/40">'Stvakarmani</span>
            </h2>
            <p className="text-sm md:text-lg text-muted-foreground font-mono uppercase tracking-[0.4em] mb-12">
              Never let there be attachment to inaction.
            </p>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="flex justify-center"
            >
              <div className="w-[1px] h-12 bg-white/20" />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

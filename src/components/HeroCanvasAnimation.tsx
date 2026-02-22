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
    stiffness: 100,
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
    }, 20);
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
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.1)';
      
      const opacity = Math.max(0.1, 0.7 - progress);
      ctx.globalAlpha = opacity;
      
      ctx.save();
      ctx.translate(centerX, centerY + (progress * 150));
      ctx.rotate(progress * Math.PI * 0.15);

      // Spine (Rachis)
      ctx.beginPath();
      ctx.moveTo(0, 500);
      ctx.lineTo(0, -450);
      ctx.stroke();

      // "Eye" of the feather (Ocellus)
      for(let i = 0; i < 7; i++) {
        ctx.beginPath();
        const rx = (30 + i * 25) * (1 + progress * 0.5);
        const ry = (40 + i * 35) * (1 + progress * 0.5);
        ctx.ellipse(0, -320, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        
        // Small detail dots on every second ring
        if (i % 2 === 0) {
          ctx.fillStyle = '#FFFFFF';
          for (let d = 0; d < 12; d++) {
            const angle = (d / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(Math.cos(angle) * rx, -320 + Math.sin(angle) * ry, 0.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Barbs (Feather strands)
      const barbCount = 60;
      for (let i = 0; i < barbCount; i++) {
        const y = -260 + (i * 12);
        const curveIntensity = 120 * Math.sin((i / barbCount) * Math.PI);
        const stretch = 1 + progress * 1.5;
        
        // Right Side Barbs
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(
          curveIntensity * stretch, y - 20, 
          curveIntensity * 2 * stretch, y - 60, 
          curveIntensity * 2.5 * stretch, y - 120
        );
        ctx.stroke();

        // Left Side Barbs
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(
          -curveIntensity * stretch, y - 20, 
          -curveIntensity * 2 * stretch, y - 60, 
          -curveIntensity * 2.5 * stretch, y - 120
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

  const text1Opacity = useTransform(smoothProgress, [0, 0.25], [1, 0]);
  const text2Opacity = useTransform(smoothProgress, [0.35, 0.55, 0.75], [0, 1, 0]);
  const text3Opacity = useTransform(smoothProgress, [0.85, 1], [0, 1]);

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
              Synthesizing Philosophical Assets... {loadProgress}%
            </p>
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-6">
          <motion.div style={{ opacity: text1Opacity }} className="text-center absolute">
            <h1 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter glow-text mb-4">
              Mastery of <br /> <span className="text-white">Action</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-mono">
              The Path of Bhagavad Gita 2.47
            </p>
          </motion.div>

          <motion.div style={{ opacity: text2Opacity }} className="text-center absolute">
            <h2 className="text-4xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
              Duty. Execution. <br /> Detachment.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground font-mono">
              Action is the path. The outcome is the shadow.
            </p>
          </motion.div>

          <motion.div style={{ opacity: text3Opacity }} className="text-center absolute">
            <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter text-white mb-8">
              Explore the Dharma
            </h2>
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="flex justify-center"
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
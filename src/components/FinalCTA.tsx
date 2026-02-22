
"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export const FinalCTA: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 30,
    damping: 25,
    restDelta: 0.001
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const render = (progress: number) => {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      // Draw Spiritual Geometry (Evolution from complexity to unity)
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.1 + (progress * 0.2);

      const layers = 12;
      const points = 60;
      const radiusBase = 200 * (1 - progress * 0.5);

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(progress * Math.PI * 0.5);

      for (let i = 0; i < layers; i++) {
        const layerRadius = radiusBase + (i * 30);
        const rotationOffset = (i * Math.PI * 2) / layers * progress;
        
        ctx.beginPath();
        for (let j = 0; j <= points; j++) {
          const angle = (j * Math.PI * 2) / points + rotationOffset;
          const x = layerRadius * Math.cos(angle);
          const y = layerRadius * Math.sin(angle);
          
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);

          // Add subtle connection lines to create a technical/sacred mesh
          if (progress > 0.5 && j % 5 === 0) {
            ctx.lineTo(0, 0);
            ctx.moveTo(x, y);
          }
        }
        ctx.stroke();
      }
      ctx.restore();

      // Inner glowing core that grows as we reach the end
      const coreSize = 2 + (progress * 50);
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, coreSize);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.fillStyle = gradient;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreSize, 0, Math.PI * 2);
      ctx.fill();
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

  // Narrative steps
  const step1Opacity = useTransform(smoothProgress, [0, 0.15, 0.25], [0, 1, 0]);
  const step2Opacity = useTransform(smoothProgress, [0.3, 0.45, 0.55], [0, 1, 0]);
  const step3Opacity = useTransform(smoothProgress, [0.6, 0.75, 0.85], [0, 1, 0]);
  const step4Opacity = useTransform(smoothProgress, [0.9, 0.98, 1], [0, 1, 1]);

  return (
    <section ref={containerRef} className="relative h-[600vh] bg-black">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-6">
          
          {/* Step 1: The Integration */}
          <motion.div style={{ opacity: step1Opacity }} className="text-center absolute">
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-white">
              The Protocol <br /> <span className="text-white/40">Is Integrated.</span>
            </h2>
            <div className="flex justify-center gap-2">
              <div className="w-12 h-[1px] bg-white/20" />
              <p className="text-[10px] font-mono uppercase tracking-[0.5em] text-white/40">
                Cognitive Realignment Complete
              </p>
              <div className="w-12 h-[1px] bg-white/20" />
            </div>
          </motion.div>

          {/* Step 2: The Actor */}
          <motion.div style={{ opacity: step2Opacity }} className="text-center absolute">
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-white">
              The Result <br /> <span className="text-white/40">Has Faded.</span>
            </h2>
            <p className="text-xs md:text-sm text-white/30 font-medium italic max-w-lg mx-auto">
              "When the expectation of outcome disappears, the system achieves perfect throughput."
            </p>
          </motion.div>

          {/* Step 3: The Presence */}
          <motion.div style={{ opacity: step3Opacity }} className="text-center absolute">
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-white">
              The Actor <br /> <span className="text-white/40">Remains.</span>
            </h2>
            <div className="p-8 border border-white/10 rounded-[2rem] bg-white/[0.02] backdrop-blur-sm">
              <p className="text-sm md:text-lg font-medium text-white/60">
                Pure intent. Absolute presence. Zero friction.
              </p>
            </div>
          </motion.div>

          {/* Step 4: The Final Command */}
          <motion.div style={{ opacity: step4Opacity }} className="text-center absolute w-full max-w-5xl">
            <div className="mb-12">
               <span className="text-[10px] font-mono uppercase tracking-[0.8em] text-white/20">The Absolute Truth</span>
            </div>
            <h2 className="text-5xl md:text-[10vw] font-black uppercase tracking-tighter leading-[0.85] text-white mb-12">
              Action. <br /> <span className="text-white/10">Now.</span>
            </h2>
            
            <div className="mt-24 border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-muted-foreground text-[10px] font-mono uppercase tracking-widest">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <p>© 2026 THE GITA PROTOCOL • STEADFAST_ACTOR</p>
              </div>
              <div className="flex gap-4 items-center opacity-40">
                <span>SYSTEM_STATUS: STABLE</span>
                <span>|</span>
                <span>ATTACHMENT_LEVEL: 0.00</span>
                <span>|</span>
                <span className="text-white font-bold">DHARMA_FULFILLED</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Subtle noise and scanline overlays */}
        <div className="absolute inset-0 pointer-events-none z-[999] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/20 to-black z-10" />
      </div>
    </section>
  );
};

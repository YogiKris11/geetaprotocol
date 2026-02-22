
"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export const AboutMe: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // Smooth out the progress for luxurious feeling
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 30,
    damping: 20,
    restDelta: 0.001
  });

  // 1. Shloka Entrance and Persistence (0% - 90%)
  // It appears early and stays until the very end of the 400vh section
  const opacityShloka = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const yShloka = useTransform(smoothProgress, [0, 0.15, 0.35, 0.5], [50, 0, 0, -120]); // Moves up slightly to make room for the box
  const scaleShloka = useTransform(smoothProgress, [0, 0.15, 0.35, 0.5], [0.95, 1, 1, 0.85]); // Scales slightly to add depth

  // 2. Rectangular Box Horizontal Slide (35% - 75%)
  const boxX = useTransform(smoothProgress, [0.35, 0.6], ["100%", "0%"]);
  const boxOpacity = useTransform(smoothProgress, [0.35, 0.5, 0.9, 1], [0, 1, 1, 0]);
  const boxScale = useTransform(smoothProgress, [0.4, 0.6], [0.8, 1]);
  const boxRotation = useTransform(smoothProgress, [0.35, 0.6], [5, 0]); // Subtle 3D rotation on entry

  // 3. Final Subtle Quote (80% - 100%)
  const finalQuoteOpacity = useTransform(smoothProgress, [0.85, 0.95], [0, 1]);
  const finalQuoteY = useTransform(smoothProgress, [0.85, 0.95], [20, 0]);

  return (
    <div ref={targetRef} className="h-[400vh] w-full relative">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-6 md:px-24 bg-black">
        
        {/* Abstract Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none">
          <h2 className="text-[20vw] font-black uppercase leading-none font-headline text-white">DUTY</h2>
        </div>

        <div className="max-w-7xl w-full flex flex-col items-center justify-center relative z-10">
          
          {/* Section Label */}
          <motion.div 
            style={{ opacity: useTransform(smoothProgress, [0, 0.1], [0, 0.4]) }} 
            className="absolute top-12"
          >
            <span className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-[0.6em] text-white">
              The First Gate: Intent
            </span>
          </motion.div>

          {/* The Sanskrit Shloka - Persistent & Magnificent */}
          <motion.div 
            style={{ 
              opacity: opacityShloka, 
              y: yShloka, 
              scale: scaleShloka,
              zIndex: 20
            }} 
            className="text-center w-full px-4 mb-8"
          >
            <h2 className="text-3xl md:text-6xl lg:text-7xl font-bold font-hindi leading-snug text-white glow-text max-w-6xl mx-auto">
              कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।<br className="hidden md:block" />
              मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥
            </h2>
          </motion.div>

          {/* Luxurious Rectangular Horizontal Box */}
          <motion.div 
            style={{ 
              opacity: boxOpacity, 
              x: boxX,
              scale: boxScale,
              rotateY: boxRotation,
              perspective: 1200,
              zIndex: 30
            }}
            className="w-full max-w-4xl bg-white text-black p-10 md:p-16 shadow-[0_40px_100px_rgba(255,255,255,0.15)] relative flex flex-col md:flex-row items-center gap-12"
          >
            {/* Design accent */}
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-black/10" />
            
            <div className="flex-1">
              <h3 className="text-xs font-mono uppercase tracking-[0.4em] text-black/40 mb-6">The Supreme Mandate</h3>
              <p className="text-3xl md:text-5xl font-black font-headline leading-tight tracking-tighter">
                Action is your <span className="underline decoration-black/10">Dharma</span>;<br />
                Results are its <span className="italic">Echo</span>.
              </p>
            </div>
            
            <div className="hidden md:block w-[1px] h-32 bg-black/5" />
            
            <div className="flex-1">
              <p className="text-sm md:text-base font-medium leading-relaxed text-black/70">
                You are the architect of your effort, not the master of the outcome. 
                Focus is sharpened only when the anxiety of reward is surrendered to the purity of the task.
              </p>
            </div>
          </motion.div>

          {/* Final Subtle Insight */}
          <motion.div 
            style={{ opacity: finalQuoteOpacity, y: finalQuoteY }}
            className="absolute bottom-12 max-w-3xl text-center"
          >
            <p className="text-lg md:text-xl font-medium text-white/40 italic leading-relaxed">
              "Find absolute peace in the intense integrity of the present act."
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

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
    stiffness: 40,
    damping: 20,
    restDelta: 0.001
  });

  // Animations for different elements
  const opacityShloka = useTransform(smoothProgress, [0, 0.2], [0, 1]);
  const yShloka = useTransform(smoothProgress, [0, 0.2], [40, 0]);

  const boxScale = useTransform(smoothProgress, [0.25, 0.45], [0.8, 1]);
  const boxRotate = useTransform(smoothProgress, [0.25, 0.45], [5, 0]);
  const boxOpacity = useTransform(smoothProgress, [0.2, 0.35], [0, 1]);

  const textRevealOpacity = useTransform(smoothProgress, [0.5, 0.65], [0, 1]);
  const textRevealY = useTransform(smoothProgress, [0.5, 0.65], [20, 0]);

  const finalQuoteOpacity = useTransform(smoothProgress, [0.75, 0.9], [0, 1]);

  return (
    <div ref={targetRef} className="h-[300vh] w-full relative">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-6 md:px-24 bg-black">
        
        {/* Abstract Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none">
          <h2 className="text-[25vw] font-black uppercase leading-none font-headline text-white">DUTY</h2>
        </div>

        <div className="max-w-7xl w-full text-center relative z-10 flex flex-col items-center">
          
          {/* Section ID */}
          <motion.div 
            style={{ opacity: opacityShloka }} 
            className="mb-12"
          >
            <span className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-[0.6em] text-white/40">
              The First Gate: Intent
            </span>
          </motion.div>

          {/* The Sanskrit Shloka - Bold & Wonderful */}
          <motion.div 
            style={{ opacity: opacityShloka, y: yShloka }} 
            className="mb-20 max-w-5xl"
          >
            <h2 className="text-4xl md:text-7xl font-bold font-hindi leading-tight text-white mb-8 glow-text">
              कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।<br />
              मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥
            </h2>
          </motion.div>

          {/* Luxurious White Box Design */}
          <motion.div 
            style={{ 
              opacity: boxOpacity, 
              scale: boxScale, 
              rotateX: boxRotate,
              perspective: 1000
            }}
            className="w-full max-w-4xl bg-white text-black p-12 md:p-24 shadow-[0_50px_100px_rgba(255,255,255,0.1)] relative"
          >
            {/* Design accents */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-black/10" />
            
            <motion.div style={{ opacity: textRevealOpacity, y: textRevealY }}>
              <h3 className="text-sm font-mono uppercase tracking-[0.4em] text-black/40 mb-8">The Supreme Mandate</h3>
              <p className="text-4xl md:text-7xl font-black font-headline leading-[1.1] tracking-tighter mb-12">
                Action is your <span className="underline decoration-black/10">Dharma</span>;<br />
                Results are its <span className="italic">Echo</span>.
              </p>
              
              <div className="h-[1px] w-full bg-black/5 mb-12" />
              
              <p className="text-sm md:text-base font-medium max-w-2xl mx-auto leading-relaxed text-black/60">
                The right to effort is absolute. We are architects of our input, not masters of the output. 
                Focus is sharpened only when the anxiety of expectation is surrendered.
              </p>
            </motion.div>
          </motion.div>

          {/* Final Subtle Insight */}
          <motion.div 
            style={{ opacity: finalQuoteOpacity }}
            className="mt-20 max-w-3xl"
          >
            <p className="text-lg md:text-xl font-medium text-white/30 italic leading-relaxed">
              "Find absolute peace in the intense integrity of the present act."
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};


"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const disciplineBeats = [
  {
    title: "KARMANYE",
    subtitle: "The Mandate of Effort",
    description: "Action is your only territory. Mastery begins where control ends.",
    alignment: "left"
  },
  {
    title: "PHALESHU",
    subtitle: "The Void of Outcome",
    description: "The fruit is a shadow. Do not chase what you cannot own.",
    alignment: "right"
  },
  {
    title: "HETUH",
    subtitle: "The Purity of Motive",
    description: "Let the task be the reward. Silence the hunger for validation.",
    alignment: "left"
  },
  {
    title: "SANGHA",
    subtitle: "The Vigor of Presence",
    description: "Detachment is not death. Move with the intensity of the divine.",
    alignment: "right"
  }
];

export const DisciplineOfAction: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 15,
    damping: 30,
    restDelta: 0.0001
  });

  // Shloka Anchor Animations
  const opacityShloka = useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);
  const yShloka = useTransform(smoothProgress, [0, 0.1], [50, -60]); 
  const scaleShloka = useTransform(smoothProgress, [0, 0.1], [0.95, 1]);

  return (
    <section ref={containerRef} className="relative h-[800vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Kinetic Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
          <motion.h2 
            style={{ 
              scale: useTransform(smoothProgress, [0, 1], [1, 1.5]),
              rotate: useTransform(smoothProgress, [0, 1], [0, 15])
            }}
            className="text-[45vw] font-black uppercase font-headline leading-none"
          >
            DHARMA
          </motion.h2>
        </div>

        {/* Vertical Progress Line */}
        <div className="absolute left-8 md:left-24 top-0 bottom-0 w-[1px] bg-white/5 z-20">
          <motion.div 
            style={{ height: useTransform(smoothProgress, [0, 1], ["0%", "100%"]) }} 
            className="w-full bg-white origin-top shadow-[0_0_15px_rgba(255,255,255,0.5)]" 
          />
        </div>

        {/* Section Heading System */}
        <div className="absolute inset-0 flex flex-col items-center justify-start z-[100] pointer-events-none pt-12">
          <motion.div 
            style={{ opacity: useTransform(smoothProgress, [0, 0.05], [0, 0.4]) }} 
          >
            <span className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-[0.6em] text-white">
              The Third Gate: The Discipline of Action
            </span>
          </motion.div>

          <motion.div 
            style={{ 
              opacity: opacityShloka, 
              y: yShloka, 
              scale: scaleShloka,
            }} 
            className="text-center w-full px-4 mt-8"
          >
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold font-hindi leading-snug text-white glow-text max-w-5xl mx-auto">
              कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।<br className="hidden md:block" />
              मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥
            </h2>
          </motion.div>
        </div>

        {/* Kinetic Beats */}
        {disciplineBeats.map((beat, idx) => {
          const step = 1 / disciplineBeats.length;
          const start = idx * step;
          const mid = start + step / 2;
          const end = (idx + 1) * step;

          const opacity = useTransform(smoothProgress, [start, mid, end], [0, 1, 0]);
          const y = useTransform(smoothProgress, [start, mid, end], [150, 0, -150]);
          const skew = useTransform(smoothProgress, [start, mid, end], [10, 0, -10]);
          const scale = useTransform(smoothProgress, [start, mid, end], [0.8, 1, 1.2]);

          return (
            <motion.div
              key={idx}
              style={{ 
                opacity,
                y,
                skewY: skew,
                scale,
                pointerEvents: 'none'
              }}
              className={`absolute inset-0 flex flex-col justify-center px-16 md:px-[15vw] ${
                beat.alignment === 'right' ? 'items-end text-right' : 'items-start text-left'
              }`}
            >
              <h3 className="text-8xl md:text-[18vw] font-black font-headline leading-[0.8] tracking-tighter text-white mb-6">
                {beat.title}
              </h3>
              
              <div className="max-w-2xl space-y-4">
                <p className="text-xl md:text-3xl font-black font-headline uppercase tracking-tighter text-white/60">
                  {beat.subtitle}
                </p>
                <div className="w-12 h-[2px] bg-white/20" />
                <p className="text-sm md:text-lg text-white/30 font-medium leading-relaxed max-w-md">
                  {beat.description}
                </p>
              </div>

              <div className="absolute bottom-12 right-12 md:right-24 font-mono text-[10px] text-white/20 tracking-[0.5em]">
                NODE_0{idx + 1} / STABILITY_CHECKED
              </div>
            </motion.div>
          );
        })}

        {/* Persistent Bottom UI */}
        <div className="absolute bottom-12 left-16 md:left-32 z-30 flex items-center gap-8">
          <div className="flex gap-4">
             <div className="w-1 h-1 rounded-full bg-white animate-pulse" />
             <div className="w-1 h-1 rounded-full bg-white/20" />
             <div className="w-1 h-1 rounded-full bg-white/20" />
          </div>
          <span className="text-[8px] font-mono uppercase tracking-widest text-white/20">
            System Synchronized with Gita 2.47
          </span>
        </div>

      </div>
    </section>
  );
};

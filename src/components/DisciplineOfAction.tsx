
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

  // Progress line height
  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative h-[800vh] bg-black">
      {/* Sticky Background UI */}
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
            style={{ height: lineHeight }} 
            className="w-full bg-white origin-top shadow-[0_0_15px_rgba(255,255,255,0.5)]" 
          />
        </div>

        {/* Section Title - Fixed */}
        <motion.div 
          style={{ opacity: useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]) }}
          className="absolute top-12 left-16 md:left-32 z-30"
        >
          <h2 className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-[1em] text-white/40">
            Chapter III: The Discipline of Action
          </h2>
        </motion.div>

        {/* Kinetic Beats */}
        {disciplineBeats.map((beat, idx) => {
          const step = 1 / disciplineBeats.length;
          const start = idx * step;
          const mid = start + step / 2;
          const end = (idx + 1) * step;

          // Opacity and Transform for text
          const opacity = useTransform(smoothProgress, [start, mid, end], [0, 1, 0]);
          const y = useTransform(smoothProgress, [start, mid, end], [100, 0, -100]);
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

              {/* Fractional Indicator */}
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

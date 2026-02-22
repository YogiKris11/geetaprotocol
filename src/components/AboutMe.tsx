"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const AboutMe: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const y1 = useTransform(scrollYProgress, [0, 0.15], [50, 0]);

  const opacity2 = useTransform(scrollYProgress, [0.25, 0.4], [0, 1]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.4], [50, 0]);

  const opacity3 = useTransform(scrollYProgress, [0.45, 0.6], [0, 1]);
  const y3 = useTransform(scrollYProgress, [0.45, 0.6], [50, 0]);

  const opacity4 = useTransform(scrollYProgress, [0.7, 0.85], [0, 1]);
  const y4 = useTransform(scrollYProgress, [0.7, 0.85], [50, 0]);

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={targetRef} className="h-[250vh] w-full relative">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-6 md:px-24 bg-background">
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.01] select-none">
          <h2 className="text-[20vw] font-black uppercase leading-none font-headline">DHARMA</h2>
        </div>

        <div className="absolute left-8 top-1/2 -translate-y-1/2 h-64 w-[2px] bg-white/5 hidden xl:block">
          <motion.div 
            style={{ scaleY, originY: 0 }} 
            className="w-full h-full bg-primary"
          />
        </div>

        <div className="max-w-5xl w-full text-left relative z-10">
          <motion.div style={{ opacity: opacity1, y: y1 }} className="mb-8">
            <span className="text-[10px] md:text-sm font-headline font-bold uppercase tracking-[0.4em] text-white/50">
              The Protocol of Duty
            </span>
          </motion.div>

          <motion.div style={{ opacity: opacity1, y: y1 }} className="mb-16">
            <h2 className="text-xl md:text-2xl font-medium tracking-tight font-headline leading-[1.2] text-white">
              Action is not a means to an end; it is a <span className="text-white font-bold underline decoration-white/20">Sadhana</span>—a practice where excellence is its own reward.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-16">
            <motion.div style={{ opacity: opacity2, y: y2 }}>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Guided by the principles of <span className="text-white font-bold">Gita 2.47</span>, we approach existence with the discipline of performing duty without attachment to the fruit.
              </p>
            </motion.div>

            <motion.div style={{ opacity: opacity3, y: y3 }}>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Whether architecting complex systems or navigating the human journey, the focus remains on the integrity of the action and the purity of the path.
              </p>
            </motion.div>
          </div>

          <motion.div 
            style={{ opacity: opacity4, y: y4 }} 
            className="relative pl-8 md:pl-12 py-4"
          >
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/20" />
            <p className="text-base md:text-lg font-medium text-muted-foreground leading-relaxed max-w-4xl">
              "Your right is to your action alone, never to its fruits." This detachment allows for <span className="text-white font-bold">fearless innovation</span> and a relentless pursuit of truth, unburdened by the ego's desire for result.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

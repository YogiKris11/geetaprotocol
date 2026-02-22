
"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const dualities = [
  {
    light: {
      title: "Dharma",
      subtitle: "The Sacred Right to Act",
      description: "Perform your duty with absolute integrity, for the act itself is the only domain you truly own. This is the foundation of your power."
    },
    dark: {
      title: "Phala",
      subtitle: "The Illusion of Control",
      description: "Claiming the fruit before the seed is sown is a theft of your own potential. Attachment to results is the architect of failure."
    }
  },
  {
    dark: {
      title: "Samatvam",
      subtitle: "Internal Equanimity",
      description: "Finding a state of joy that is independent of the chaotic tides of success or failure. This is true spiritual stability."
    },
    light: {
      title: "Dukkha",
      subtitle: "Bondage to Outcome",
      description: "Suffering is born when your peace of mind is held hostage by the results of your actions. Release the hostage, find the peace."
    }
  },
  {
    light: {
      title: "Sattva",
      subtitle: "Purity of Motive",
      description: "Moving with the clarity of a lens, where the necessity of the task itself is the sole driver. Action is its own reward."
    },
    dark: {
      title: "Rajas",
      subtitle: "The Fever of Greed",
      description: "Moving only when enticed by reward turns your sacred effort into a mere transaction. Greed is a heavy chain."
    }
  },
  {
    dark: {
      title: "Yoga",
      subtitle: "Intensity of Presence",
      description: "Vigorous, intense effort performed with a spirit that is already at rest. Be detached in mind, but relentless in action."
    },
    light: {
      title: "Tamas",
      subtitle: "The Trap of Apathy",
      description: "Allowing detachment to degrade into laziness is the ultimate betrayal of your nature. Detachment is not a synonym for death."
    }
  },
  {
    light: {
      title: "Ananda",
      subtitle: "The Bliss of Detachment",
      description: "The supreme freedom found when the 'I' is removed from the equation. When the actor disappears, the action becomes divine."
    },
    dark: {
      title: "Moha",
      subtitle: "The Cloud of Delusion",
      description: "Getting lost in the 'what-ifs' of the future instead of the absolute 'is' of the present. Delusion is the enemy of the now."
    }
  }
];

export const DualityScroll: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Luxurious, heavy spring for the overall progression
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 25,
    damping: 25,
    restDelta: 0.0001
  });

  return (
    <section ref={targetRef} className="h-[1000vh] bg-black relative">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Decorative Element - High Contrast Ghost Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
          <motion.h2 
            style={{ 
              scale: useTransform(smoothProgress, [0, 1], [1, 1.5]),
              rotate: useTransform(smoothProgress, [0, 1], [0, 10])
            }}
            className="text-[40vw] font-black uppercase font-headline tracking-tighter"
          >
            DUAL
          </motion.h2>
        </div>

        {dualities.map((pair, idx) => {
          const stepSize = 1 / dualities.length;
          const start = idx * stepSize;
          const end = (idx + 1) * stepSize;
          const mid = start + stepSize / 2;

          // Opacity: Bell curve reveal
          const opacity = useTransform(smoothProgress, [start, start + 0.1 * stepSize, mid, end - 0.1 * stepSize, end], [0, 1, 1, 1, 0]);
          
          // 3D Cinematic Sliders
          const isEven = idx % 2 === 0;
          
          // Position Transforms
          const leftX = useTransform(smoothProgress, [start, mid, end], [isEven ? "-120%" : "0%", "0%", isEven ? "0%" : "-120%"]);
          const rightX = useTransform(smoothProgress, [start, mid, end], [isEven ? "120%" : "0%", "0%", isEven ? "0%" : "120%"]);
          
          // 3D Rotation Transforms
          const leftRotateY = useTransform(smoothProgress, [start, mid, end], [isEven ? -45 : 0, 0, isEven ? 0 : 45]);
          const rightRotateY = useTransform(smoothProgress, [start, mid, end], [isEven ? 45 : 0, 0, isEven ? 0 : -45]);
          
          // Scale and Depth
          const scale = useTransform(smoothProgress, [start, mid, end], [0.8, 1, 0.8]);
          const z = useTransform(smoothProgress, [start, mid, end], [-500, 0, -500]);

          return (
            <motion.div
              key={idx}
              style={{ 
                opacity,
                zIndex: 50 - idx,
                perspective: 2000 
              }}
              className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-0 md:gap-12 px-6 md:px-24"
            >
              {/* Light Box (The Path of Light) */}
              <motion.div 
                style={{ 
                  x: leftX, 
                  rotateY: leftRotateY,
                  scale,
                  z,
                  transformStyle: 'preserve-3d'
                }}
                className="w-full max-w-xl bg-white text-black p-10 md:p-20 shadow-[0_100px_200px_rgba(255,255,255,0.05)] rounded-none flex flex-col justify-between h-[450px] md:h-[650px] relative overflow-hidden group"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 p-6 opacity-20 font-mono text-[10px] tracking-widest">GATEWAY_LIGHT_{idx + 1}</div>
                
                <div style={{ transform: 'translateZ(100px)' }}>
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.6em] mb-8 opacity-40">Divine Path</h4>
                  <h3 className="text-6xl md:text-9xl font-black font-headline uppercase leading-none mb-6 tracking-tighter">
                    {pair.light.title}
                  </h3>
                </div>
                
                <div style={{ transform: 'translateZ(60px)' }} className="space-y-6">
                  <p className="text-3xl md:text-4xl font-black tracking-tight leading-none">
                    {pair.light.subtitle}
                  </p>
                  <p className="text-sm md:text-xl opacity-70 leading-relaxed font-medium max-w-md">
                    {pair.light.description}
                  </p>
                </div>

                {/* Perspective Interaction Indicator */}
                <div className="absolute bottom-10 left-10 w-12 h-[1px] bg-black/20" />
              </motion.div>

              {/* Dark Box (The Shadow of Outcome) */}
              <motion.div 
                style={{ 
                  x: rightX, 
                  rotateY: rightRotateY,
                  scale,
                  z,
                  transformStyle: 'preserve-3d'
                }}
                className="w-full max-w-xl bg-zinc-950 text-white p-10 md:p-20 border border-white/5 shadow-2xl rounded-none flex flex-col justify-between h-[450px] md:h-[650px] relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 p-6 opacity-20 font-mono text-[10px] tracking-widest">VOID_REALM_{idx + 1}</div>

                <div style={{ transform: 'translateZ(100px)' }}>
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.6em] mb-8 opacity-20 text-white">The Shadow</h4>
                  <h3 className="text-6xl md:text-9xl font-black font-headline uppercase leading-none mb-6 tracking-tighter">
                    {pair.dark.title}
                  </h3>
                </div>
                
                <div style={{ transform: 'translateZ(60px)' }} className="space-y-6">
                  <p className="text-3xl md:text-4xl font-black tracking-tight leading-none">
                    {pair.dark.subtitle}
                  </p>
                  <p className="text-sm md:text-xl text-white/40 leading-relaxed font-medium max-w-md">
                    {pair.dark.description}
                  </p>
                </div>

                <div className="absolute bottom-10 right-10 w-12 h-[1px] bg-white/20" />
              </motion.div>
            </motion.div>
          );
        })}

        {/* Persistent High-End Navigation Indicator */}
        <motion.div 
          style={{ opacity: useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]) }}
          className="absolute bottom-12 text-center w-full z-[100]"
        >
          <div className="flex flex-col items-center gap-6">
            <span className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-[1em] text-white/40">
              The Crucible of Duality
            </span>
            <div className="h-[2px] w-48 bg-white/5 relative overflow-hidden">
               <motion.div 
                 style={{ scaleX: smoothProgress }}
                 className="absolute inset-0 bg-white origin-left"
               />
            </div>
            <div className="flex gap-12 font-mono text-[8px] text-white/20 tracking-widest uppercase">
               <span>Pillar {Math.min(5, Math.floor(smoothProgress.get() * 5) + 1)}</span>
               <span>Status: {smoothProgress.get() > 0.9 ? 'Resolved' : 'Navigating'}</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

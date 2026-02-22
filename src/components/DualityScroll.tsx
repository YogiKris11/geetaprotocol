
"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const dualities = [
  {
    light: {
      title: "Dharma",
      subtitle: "The Sacred Right to Act",
      description: "Perform your duty with absolute integrity, for the act itself is the only domain you truly own."
    },
    dark: {
      title: "Phala",
      subtitle: "The Illusion of Control",
      description: "Claiming the fruit before the seed is sown is a theft of your own potential and presence."
    }
  },
  {
    dark: {
      title: "Samatvam",
      subtitle: "Internal Equanimity",
      description: "Finding a state of joy that is independent of the chaotic tides of success or failure."
    },
    light: {
      title: "Dukkha",
      subtitle: "Bondage to Outcome",
      description: "Suffering is born when your peace of mind is held hostage by the results of your actions."
    }
  },
  {
    light: {
      title: "Sattva",
      subtitle: "Purity of Motive",
      description: "Moving with the clarity of a lens, where the necessity of the task itself is the sole driver."
    },
    dark: {
      title: "Rajas",
      subtitle: "The Fever of Greed",
      description: "Moving only when enticed by reward, turning your sacred effort into a mere transaction."
    }
  },
  {
    dark: {
      title: "Yoga",
      subtitle: "Intensity of Presence",
      description: "Vigorous, intense effort performed with a spirit that is already at rest, detached and free."
    },
    light: {
      title: "Tamas",
      subtitle: "The Trap of Apathy",
      description: "Allowing detachment to degrade into laziness, the ultimate betrayal of your spiritual nature."
    }
  },
  {
    light: {
      title: "Ananda",
      subtitle: "The Bliss of Detachment",
      description: "The supreme freedom found when the 'I' is removed from the equation of action."
    },
    dark: {
      title: "Moha",
      subtitle: "The Cloud of Delusion",
      description: "Getting lost in the 'what-ifs' of the future instead of the absolute 'is' of the present."
    }
  }
];

export const DualityScroll: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Luxurious spring for the overall progression
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 30,
    damping: 20,
    restDelta: 0.001
  });

  return (
    <section ref={targetRef} className="h-[800vh] bg-black relative">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Decorative Element */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none">
          <h2 className="text-[30vw] font-black uppercase font-headline tracking-tighter">DUALITY</h2>
        </div>

        {dualities.map((pair, idx) => {
          const stepSize = 1 / dualities.length;
          const start = idx * stepSize;
          const end = (idx + 1) * stepSize;
          const mid = start + stepSize / 2;

          // Opacity: Fade in early, stay solid in mid, fade out late
          const opacity = useTransform(smoothProgress, [start, start + 0.05, mid, end - 0.05, end], [0, 1, 1, 1, 0]);
          
          // 3D Transforms and Sliding
          // Alternating side movements for "unpredictable" feel
          const isEven = idx % 2 === 0;
          
          const leftX = useTransform(smoothProgress, [start, mid, end], [isEven ? "-150%" : "0%", "0%", isEven ? "0%" : "-150%"]);
          const rightX = useTransform(smoothProgress, [start, mid, end], [isEven ? "150%" : "0%", "0%", isEven ? "0%" : "150%"]);
          
          const leftRotate = useTransform(smoothProgress, [start, mid, end], [isEven ? -15 : 0, 0, isEven ? 0 : 15]);
          const rightRotate = useTransform(smoothProgress, [start, mid, end], [isEven ? 15 : 0, 0, isEven ? 0 : -15]);

          const yOffset = useTransform(smoothProgress, [start, mid, end], [50, 0, -50]);

          return (
            <motion.div
              key={idx}
              style={{ 
                opacity,
                zIndex: 50 - idx,
                perspective: 2000 
              }}
              className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-6 px-6 md:px-24"
            >
              {/* Light Box (White with Black Text) */}
              <motion.div 
                style={{ 
                  x: leftX, 
                  y: yOffset,
                  rotateY: leftRotate,
                  transformStyle: 'preserve-3d'
                }}
                className="w-full max-w-lg bg-white text-black p-8 md:p-14 shadow-[0_60px_120px_rgba(255,255,255,0.05)] rounded-none flex flex-col justify-between h-[400px] md:h-[550px] relative overflow-hidden"
              >
                {/* Design Detail */}
                <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-[10px]">P_PATH_{idx + 1}</div>
                
                <div style={{ transform: 'translateZ(50px)' }}>
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.5em] mb-6 opacity-40">Divine Path</h4>
                  <h3 className="text-5xl md:text-8xl font-black font-headline uppercase leading-none mb-4 tracking-tighter">
                    {pair.light.title}
                  </h3>
                </div>
                
                <div style={{ transform: 'translateZ(30px)' }}>
                  <p className="text-2xl md:text-3xl font-black tracking-tight mb-6 leading-none">
                    {pair.light.subtitle}
                  </p>
                  <p className="text-sm md:text-lg opacity-80 leading-relaxed font-medium">
                    {pair.light.description}
                  </p>
                </div>
              </motion.div>

              {/* Dark Box (Black with White Text) */}
              <motion.div 
                style={{ 
                  x: rightX, 
                  y: yOffset,
                  rotateY: rightRotate,
                  transformStyle: 'preserve-3d'
                }}
                className="w-full max-w-lg bg-zinc-950 text-white p-8 md:p-14 border border-white/5 shadow-2xl rounded-none flex flex-col justify-between h-[400px] md:h-[550px] relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 p-4 opacity-10 font-mono text-[10px]">S_VOID_{idx + 1}</div>

                <div style={{ transform: 'translateZ(50px)' }}>
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.5em] mb-6 opacity-20 text-white">The Shadow</h4>
                  <h3 className="text-5xl md:text-8xl font-black font-headline uppercase leading-none mb-4 tracking-tighter">
                    {pair.dark.title}
                  </h3>
                </div>
                
                <div style={{ transform: 'translateZ(30px)' }}>
                  <p className="text-2xl md:text-3xl font-black tracking-tight mb-6 leading-none">
                    {pair.dark.subtitle}
                  </p>
                  <p className="text-sm md:text-lg text-white/40 leading-relaxed font-medium">
                    {pair.dark.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          );
        })}

        {/* Persistent Section Indicator */}
        <motion.div 
          style={{ opacity: useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 0.5, 0.5, 0]) }}
          className="absolute bottom-10 text-center w-full z-[100]"
        >
          <div className="flex flex-col items-center gap-4">
            <span className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-[0.8em] text-white/60">
              The Crucible of Duality
            </span>
            <div className="h-[1px] w-32 bg-white/20 relative overflow-hidden">
               <motion.div 
                 style={{ scaleX: smoothProgress }}
                 className="absolute inset-0 bg-white origin-left"
               />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

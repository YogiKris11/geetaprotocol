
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

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 20,
    damping: 30,
    restDelta: 0.0001
  });

  // Shloka Anchor Animations
  const opacityShloka = useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);
  const yShloka = useTransform(smoothProgress, [0, 0.1], [50, -60]); 
  const scaleShloka = useTransform(smoothProgress, [0, 0.1], [0.95, 1]);

  return (
    <section ref={targetRef} className="h-[1200vh] bg-black relative">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Decorative Element */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none">
          <motion.h2 
            style={{ 
              scale: useTransform(smoothProgress, [0, 1], [1, 2]),
              rotate: useTransform(smoothProgress, [0, 1], [0, -15])
            }}
            className="text-[40vw] font-black uppercase font-headline tracking-tighter"
          >
            ACTION
          </motion.h2>
        </div>

        {/* Section Heading System */}
        <div className="absolute inset-0 flex flex-col items-center justify-start z-[100] pointer-events-none pt-12">
          <motion.div 
            style={{ opacity: useTransform(smoothProgress, [0, 0.05], [0, 0.4]) }} 
          >
            <span className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-[0.6em] text-white">
              The Second Gate: The Crucible of Duality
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

        {dualities.map((pair, idx) => {
          const stepSize = 1 / dualities.length;
          const start = idx * stepSize;
          const end = (idx + 1) * stepSize;
          const mid = start + stepSize / 2;

          const opacity = useTransform(smoothProgress, [start, start + 0.05 * stepSize, mid, end - 0.05 * stepSize, end], [0, 1, 1, 1, 0]);
          const entryAngle = idx % 2 === 0 ? 35 : -35;
          const yOffset = idx % 2 === 0 ? 80 : -80;
          
          const leftX = useTransform(smoothProgress, [start, mid, end], ["-100%", "0%", "-100%"]);
          const rightX = useTransform(smoothProgress, [start, mid, end], ["100%", "0%", "100%"]);
          
          const leftRotateY = useTransform(smoothProgress, [start, mid, end], [entryAngle, 0, -entryAngle]);
          const rightRotateY = useTransform(smoothProgress, [start, mid, end], [-entryAngle, 0, entryAngle]);
          
          const scale = useTransform(smoothProgress, [start, mid, end], [0.9, 1, 0.9]);
          const z = useTransform(smoothProgress, [start, mid, end], [-800, 0, -800]);
          const y = useTransform(smoothProgress, [start, mid, end], [yOffset, 0, -yOffset]);

          return (
            <motion.div
              key={idx}
              style={{ 
                opacity,
                zIndex: 50 - idx,
                perspective: 2500 
              }}
              className="absolute inset-0 flex flex-col md:flex-row items-center justify-center pt-24"
            >
              <motion.div 
                style={{ 
                  x: leftX, 
                  y: y,
                  rotateY: leftRotateY,
                  scale,
                  z,
                  transformStyle: 'preserve-3d'
                }}
                className="w-full md:w-1/2 bg-white text-black p-12 md:p-24 shadow-2xl flex flex-col justify-center h-1/2 md:h-full relative overflow-hidden group border-r border-black/5"
              >
                <div className="absolute top-0 left-0 p-8 opacity-20 font-mono text-[9px] tracking-[0.8em] uppercase">Gateway_0{idx + 1}_Light</div>
                
                <div style={{ transform: 'translateZ(150px)' }} className="relative z-10">
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.8em] mb-12 opacity-30">Dharmic Mandate</h4>
                  <h3 className="text-7xl md:text-[10vw] font-black font-headline uppercase leading-[0.85] mb-8 tracking-tighter">
                    {pair.light.title}
                  </h3>
                  <div className="w-24 h-[2px] bg-black/10 mb-12" />
                  <div className="max-w-md">
                    <p className="text-3xl md:text-5xl font-black tracking-tighter leading-none mb-6">
                      {pair.light.subtitle}
                    </p>
                    <p className="text-sm md:text-lg opacity-60 leading-relaxed font-medium">
                      {pair.light.description}
                    </p>
                  </div>
                </div>

                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                  style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
                />
              </motion.div>

              <motion.div 
                style={{ 
                  x: rightX, 
                  y: useTransform(smoothProgress, [start, mid, end], [-yOffset, 0, yOffset]),
                  rotateY: rightRotateY,
                  scale,
                  z,
                  transformStyle: 'preserve-3d'
                }}
                className="w-full md:w-1/2 bg-black text-white p-12 md:p-24 shadow-2xl flex flex-col justify-center h-1/2 md:h-full relative overflow-hidden group border-l border-white/5"
              >
                <div className="absolute top-0 right-0 p-8 opacity-20 font-mono text-[9px] tracking-[0.8em] uppercase">Void_0{idx + 1}_Dark</div>

                <div style={{ transform: 'translateZ(150px)' }} className="relative z-10">
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.8em] mb-12 opacity-30 text-white">The Attachment</h4>
                  <h3 className="text-7xl md:text-[10vw] font-black font-headline uppercase leading-[0.85] mb-8 tracking-tighter text-white">
                    {pair.dark.title}
                  </h3>
                  <div className="w-24 h-[2px] bg-white/10 mb-12" />
                  <div className="max-w-md">
                    <p className="text-3xl md:text-5xl font-black tracking-tighter leading-none mb-6">
                      {pair.dark.subtitle}
                    </p>
                    <p className="text-sm md:text-lg text-white/40 leading-relaxed font-medium">
                      {pair.dark.description}
                    </p>
                  </div>
                </div>

                <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
                  style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }} 
                />
              </motion.div>
            </motion.div>
          );
        })}

        {/* Persistent Indicator */}
        <motion.div 
          style={{ opacity: useTransform(smoothProgress, [0, 0.02, 0.98, 1], [0, 1, 1, 0]) }}
          className="absolute bottom-12 text-center w-full z-[100]"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="h-[1px] w-64 bg-white/5 relative overflow-hidden">
               <motion.div 
                 style={{ scaleX: smoothProgress }}
                 className="absolute inset-0 bg-white origin-left"
               />
            </div>
            <div className="flex gap-12 font-mono text-[8px] text-white/20 tracking-widest uppercase">
               <span>Pillar 0{Math.min(5, Math.floor(smoothProgress.get() * 5) + 1)}</span>
               <span>Frequency: {Math.floor(smoothProgress.get() * 100)} Hz</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

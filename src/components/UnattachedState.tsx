
"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const unattachedBeats = [
  {
    title: "RELEASE",
    subtitle: "The Phantom of Tomorrow",
    description: "Let go of the version of the future you are trying to build. The only reality is the friction of the present act.",
    alignment: "center"
  },
  {
    title: "FLOW",
    subtitle: "Movement without Friction",
    description: "When the anxiety of 'what if' disappears, the system achieves a state of zero-resistance throughput.",
    alignment: "left"
  },
  {
    title: "VOID",
    subtitle: "The Fullness of Nothing",
    description: "In the space where your expectations used to live, find the absolute clarity of pure intent.",
    alignment: "right"
  },
  {
    title: "SILENCE",
    subtitle: "Ending the Transaction",
    description: "Silence the internal voice that negotiates for reward. Act because it is your nature, not your currency.",
    alignment: "center"
  },
  {
    title: "POWER",
    subtitle: "The Invincible Actor",
    description: "The one who wants nothing from the world is the only one the world cannot break.",
    alignment: "left"
  },
  {
    title: "ANANDA",
    subtitle: "The Bliss of Presence",
    description: "A state of joy that is independent of the chaotic tides of success or failure. This is true stability.",
    alignment: "right"
  },
  {
    title: "FREEDOM",
    subtitle: "Action as a Prayer",
    description: "The final door. Moving beyond the self to serve the broader architecture of life. You are free.",
    alignment: "center"
  }
];

export const UnattachedState: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 20,
    damping: 35,
    restDelta: 0.0001
  });

  // Shloka Anchor Animations
  const opacityShloka = useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);
  const yShloka = useTransform(smoothProgress, [0, 0.1], [50, -60]); 
  const scaleShloka = useTransform(smoothProgress, [0, 0.1], [0.95, 1]);

  return (
    <section ref={containerRef} className="relative h-[1200vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Kinetic Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <motion.h2 
            style={{ 
              scale: useTransform(smoothProgress, [0, 1], [1, 2.5]),
              rotate: useTransform(smoothProgress, [0, 1], [0, -25]),
              opacity: useTransform(smoothProgress, [0, 0.5, 1], [0.02, 0.05, 0.02])
            }}
            className="text-[35vw] font-black uppercase font-headline leading-none text-white whitespace-nowrap"
          >
            MUKTI
          </motion.h2>
        </div>

        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }} 
        />

        {/* Section Heading System */}
        <div className="absolute inset-0 flex flex-col items-center justify-start z-[100] pointer-events-none pt-12">
          <motion.div 
            style={{ opacity: useTransform(smoothProgress, [0, 0.05], [0, 0.4]) }} 
          >
            <span className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-[0.6em] text-white">
              The Fourth Gate: The Unattached State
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

        {/* Narrative Nodes */}
        {unattachedBeats.map((beat, idx) => {
          const step = 1 / unattachedBeats.length;
          const start = idx * step;
          const mid = start + step / 2;
          const end = (idx + 1) * step;

          const opacity = useTransform(smoothProgress, [start, mid, end], [0, 1, 0]);
          const scale = useTransform(smoothProgress, [start, mid, end], [0.7, 1, 1.3]);
          const y = useTransform(smoothProgress, [start, mid, end], [150, 0, -150]);
          const rotateY = useTransform(smoothProgress, [start, mid, end], [idx % 2 === 0 ? 30 : -30, 0, idx % 2 === 0 ? -30 : 30]);
          const z = useTransform(smoothProgress, [start, mid, end], [-500, 0, -500]);

          return (
            <motion.div
              key={idx}
              style={{ 
                opacity,
                scale,
                y,
                rotateY,
                z,
                perspective: 2000,
                transformStyle: 'preserve-3d',
                pointerEvents: 'none'
              }}
              className={`absolute inset-0 flex flex-col justify-center px-12 md:px-[10vw] pt-24 ${
                beat.alignment === 'right' ? 'items-end text-right' : 
                beat.alignment === 'left' ? 'items-start text-left' : 
                'items-center text-center'
              }`}
            >
              <div style={{ transform: 'translateZ(200px)' }}>
                <h3 className="text-8xl md:text-[18vw] font-black font-headline leading-[0.75] tracking-tighter text-white mb-8">
                  {beat.title}
                </h3>
                
                <div className={`max-w-2xl space-y-6 ${beat.alignment === 'center' ? 'mx-auto' : ''}`}>
                  <p className="text-2xl md:text-5xl font-black font-headline uppercase tracking-tighter text-white/70">
                    {beat.subtitle}
                  </p>
                  <div className={`h-[2px] bg-white/20 ${
                    beat.alignment === 'right' ? 'ml-auto w-24' : 
                    beat.alignment === 'left' ? 'w-24' : 
                    'mx-auto w-32'
                  }`} />
                  <p className="text-sm md:text-xl text-white/30 font-medium leading-relaxed max-w-lg mx-auto md:mx-0">
                    {beat.description}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-24 font-mono text-[8px] md:text-[10px] text-white/10 tracking-[0.8em] uppercase">
                DETACHMENT_NODE_0{idx + 1} // STATUS: STABILIZING
              </div>
            </motion.div>
          );
        })}

        {/* Progress Line */}
        <div className="absolute right-12 top-1/4 bottom-1/4 w-[1px] bg-white/5 hidden md:block">
           <motion.div 
             style={{ 
               scaleY: smoothProgress,
               originY: 0
             }}
             className="w-full h-full bg-white/40 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
           />
        </div>

        {/* Persistent Bottom Data UI */}
        <div className="absolute bottom-12 left-12 md:left-24 z-50 flex flex-col gap-4">
           <div className="flex items-center gap-6">
              <div className="flex gap-1.5">
                {[...Array(7)].map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ 
                      opacity: Math.floor(smoothProgress.get() * 7) >= i ? 1 : 0.2,
                      scale: Math.floor(smoothProgress.get() * 7) === i ? 1.5 : 1
                    }}
                    className="w-1 h-1 rounded-full bg-white"
                  />
                ))}
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.4em] text-white/30">
                Synchronizing with Gita 2.47 Protocol
              </span>
           </div>
           <div className="h-[1px] w-48 bg-white/10" />
           <div className="flex gap-8 text-[8px] font-mono text-white/20 tracking-widest uppercase">
              <span>Entropy: Low</span>
              <span>Attachment: {Math.max(0, 100 - Math.floor(smoothProgress.get() * 100))}%</span>
              <span>State: {smoothProgress.get() > 0.9 ? 'UNBOUND' : 'DECOUPLING'}</span>
           </div>
        </div>

      </div>
    </section>
  );
};

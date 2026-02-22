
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
      title: "Adharma",
      subtitle: "The Claim to Result",
      description: "Claiming the fruit before the seed is sown is a theft of your own potential and presence."
    }
  },
  {
    dark: {
      title: "Sukha",
      subtitle: "Internal Equanimity",
      description: "Finding a state of joy that is independent of the chaotic tides of success or failure."
    },
    light: {
      title: "Dukkha",
      subtitle: "External Dependency",
      description: "Suffering is born when your peace of mind is held hostage by the outcome of your actions."
    }
  },
  {
    light: {
      title: "Sattva",
      subtitle: "Purity of Motive",
      description: "Moving with the clarity of a lens, where the necessity of the task is the sole driver."
    },
    dark: {
      title: "Rajas",
      subtitle: "The Fever of Greed",
      description: "Moving only when enticed by reward, turning your sacred effort into a mere transaction."
    }
  },
  {
    dark: {
      title: "Samatvam",
      subtitle: "Centered Power",
      description: "The invincible strength of one who remains unshakeable amidst the dualities of existence."
    },
    light: {
      title: "Moha",
      subtitle: "The Cloud of Delusion",
      description: "Getting lost in the 'what-ifs' of the future instead of the 'is' of the present moment."
    }
  },
  {
    light: {
      title: "Yoga",
      subtitle: "Skill in Action",
      description: "Vigorous, intense effort performed with a spirit that is already at rest, detached and free."
    },
    dark: {
      title: "Tamas",
      subtitle: "The Trap of Apathy",
      description: "Allowing detachment to degrade into laziness, the ultimate betrayal of your spiritual nature."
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
    stiffness: 35,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <section ref={targetRef} className="h-[600vh] bg-black relative">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.01] select-none">
          <h2 className="text-[25vw] font-black uppercase font-headline">DUALITY</h2>
        </div>

        {dualities.map((pair, idx) => {
          const start = idx * 0.2;
          const mid = start + 0.1;
          const end = start + 0.2;

          // Animation values for the whole pair
          const opacity = useTransform(smoothProgress, [start, mid, mid + 0.05, end], [0, 1, 1, 0]);
          const scale = useTransform(smoothProgress, [start, mid, end], [0.8, 1, 0.9]);
          
          // Box specific movements
          const leftX = useTransform(smoothProgress, [start, mid], ["-120%", "0%"]);
          const rightX = useTransform(smoothProgress, [start, mid], ["120%", "0%"]);
          
          const leftRotate = useTransform(smoothProgress, [start, mid], [-10, 0]);
          const rightRotate = useTransform(smoothProgress, [start, mid], [10, 0]);

          return (
            <motion.div
              key={idx}
              style={{ opacity, scale, zIndex: 50 - idx }}
              className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-6 px-6 md:px-24"
            >
              {/* Light Box (White with Black Text) */}
              <motion.div 
                style={{ x: idx % 2 === 0 ? leftX : rightX, rotateY: leftRotate }}
                className="w-full max-w-lg bg-white text-black p-8 md:p-12 shadow-[0_50px_100px_rgba(255,255,255,0.05)] rounded-sm flex flex-col justify-between h-[350px] md:h-[450px]"
              >
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.5em] mb-4 opacity-40">Divine Path</h4>
                  <h3 className="text-4xl md:text-6xl font-black font-headline uppercase leading-none mb-4">
                    {(pair.light || pair.dark).title}
                  </h3>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-bold tracking-tight mb-4">
                    {(pair.light || pair.dark).subtitle}
                  </p>
                  <p className="text-sm md:text-base opacity-70 leading-relaxed font-medium">
                    {(pair.light || pair.dark).description}
                  </p>
                </div>
              </motion.div>

              {/* Dark Box (Black with White Text) */}
              <motion.div 
                style={{ x: idx % 2 === 0 ? rightX : leftX, rotateY: rightRotate }}
                className="w-full max-w-lg bg-zinc-950 text-white p-8 md:p-12 border border-white/5 shadow-2xl rounded-sm flex flex-col justify-between h-[350px] md:h-[450px]"
              >
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.5em] mb-4 opacity-20">The Shadow</h4>
                  <h3 className="text-4xl md:text-6xl font-black font-headline uppercase leading-none mb-4">
                    {(pair.dark && pair.light ? pair.dark : pair.light).title}
                  </h3>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-bold tracking-tight mb-4">
                    {(pair.dark && pair.light ? pair.dark : pair.light).subtitle}
                  </p>
                  <p className="text-sm md:text-base text-white/40 leading-relaxed font-medium">
                    {(pair.dark && pair.light ? pair.dark : pair.light).description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          );
        })}

        {/* Section Title */}
        <motion.div 
          style={{ opacity: useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 0.4, 0.4, 0]) }}
          className="absolute bottom-12 text-center w-full"
        >
          <span className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-[0.8em] text-white">
            The Crucible of Duality
          </span>
        </motion.div>

      </div>
    </section>
  );
};

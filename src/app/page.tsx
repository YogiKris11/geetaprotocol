
"use client";

import React from 'react';
import { HeroCanvasAnimation } from '@/components/HeroCanvasAnimation';
import { AboutMe } from '@/components/AboutMe';
import { FinalCTA } from '@/components/FinalCTA';
import { DualityScroll } from '@/components/DualityScroll';
import { DisciplineOfAction } from '@/components/DisciplineOfAction';
import { UnattachedState } from '@/components/UnattachedState';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function Home() {
  const { scrollYProgress: totalProgress } = useScroll();
  const progressBarWidth = useSpring(totalProgress, { stiffness: 100, damping: 30 });

  return (
    <main className="relative bg-black">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-white z-[1000] origin-left"
        style={{ scaleX: progressBarWidth }}
      />

      <nav className="fixed top-0 left-0 w-full z-[100] p-8 flex justify-between items-center mix-blend-difference">
        <div className="text-[10px] md:text-xs font-black font-headline uppercase tracking-[0.3em] text-white/60">
          The <span className="text-white">Gita</span> Protocol
        </div>
        <div className="text-[10px] md:text-xs font-black font-headline uppercase tracking-[0.3em] text-white/60 text-right">
          Yogesh's <span className="text-white">Essence</span>
        </div>
      </nav>

      <section id="hero" className="relative h-[600vh]">
        <HeroCanvasAnimation />
      </section>

      <section id="philosophy" className="relative">
        <AboutMe />
      </section>

      <section id="crucible" className="relative">
        <DualityScroll />
      </section>

      <section id="discipline" className="relative">
        <DisciplineOfAction />
      </section>

      <section id="unattached" className="relative">
        <UnattachedState />
      </section>

      <section id="reverence" className="relative z-10">
        <FinalCTA />
      </section>

      <div className="fixed inset-0 pointer-events-none z-[999] opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </main>
  );
}

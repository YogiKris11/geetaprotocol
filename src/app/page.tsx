
"use client";

import React, { useRef } from 'react';
import { HeroCanvasAnimation } from '@/components/HeroCanvasAnimation';
import { AboutMe } from '@/components/AboutMe';
import { ProjectCard } from '@/components/ProjectCard';
import { FinalCTA } from '@/components/FinalCTA';
import { SkillsArsenal } from '@/components/SkillsArsenal';
import { wisdomNodes } from '@/app/data/projects';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function Home() {
  const featuredNodes = wisdomNodes.filter(p => p.featured);
  const wisdomRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: wisdomRef,
    offset: ["start start", "end end"]
  });

  const xTranslate = useTransform(scrollYProgress, [0, 1], ["0%", "-220%"]);
  const smoothX = useSpring(xTranslate, { stiffness: 50, damping: 25, restDelta: 0.001 });
  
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
      </nav>

      <section id="hero" className="relative h-[600vh]">
        <HeroCanvasAnimation />
      </section>

      <section id="philosophy" className="relative">
        <AboutMe />
      </section>

      <section id="structure" className="relative">
        <SkillsArsenal />
      </section>

      <section id="manifestations" ref={wisdomRef} className="relative h-[450vh] bg-black">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
          
          <div className="absolute top-[12%] left-0 w-full px-8 md:px-24 flex justify-between items-end z-20 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              <h2 className="text-xl md:text-2xl font-bold uppercase leading-none tracking-tighter font-headline text-white">
                Dimensions <br /> <span className="text-white/40">of Action</span>
              </h2>
            </motion.div>
            
            <div className="hidden md:block text-right mb-4">
              <p className="text-white/20 font-mono text-[9px] uppercase tracking-[0.5em] mb-2">Cycle of Dharma</p>
              <div className="flex gap-2 justify-end">
                <motion.div 
                  className="h-[1px] bg-white/20" 
                  style={{ width: useTransform(scrollYProgress, [0, 1], ["0px", "120px"]) }}
                />
              </div>
            </div>
          </div>

          <motion.div 
            style={{ x: smoothX }} 
            className="flex gap-20 md:gap-40 px-8 md:px-[15vw] items-center whitespace-nowrap"
          >
            {featuredNodes.map((node, idx) => (
              <ProjectCard key={node.id} project={node} index={idx} />
            ))}
          </motion.div>

          <div className="absolute bottom-10 right-0 pointer-events-none select-none overflow-hidden w-full">
            <motion.span 
              style={{ x: useTransform(scrollYProgress, [0, 1], ["10%", "-30%"]) }}
              className="text-[18vw] font-black text-white/[0.02] font-headline whitespace-nowrap leading-none block"
            >
              KARMANYE VADHIKARASTE
            </motion.span>
          </div>
        </div>
      </section>

      <section id="reverence" className="relative z-10">
        <FinalCTA />
      </section>

      <div className="fixed inset-0 pointer-events-none z-[999] opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </main>
  );
}

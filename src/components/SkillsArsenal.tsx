"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Layers, Zap, Activity, Shield, Anchor, Target, Scale } from 'lucide-react';

const pillars = [
  {
    name: 'Rightful Action',
    description: 'The recognition that action is a fundamental duty. We act because it is our nature and our responsibility, not because we seek to gain.',
    proficiency: 100,
    icon: <Target className="w-8 h-8" />,
    tech: ['Karmanye', 'Vadhikaraste', 'Duty']
  },
  {
    name: 'Fruitless Intent',
    description: 'Detachment from the results of one\'s work. This creates a state of equanimity where failure and success are viewed with the same steady eye.',
    proficiency: 100,
    icon: <Shield className="w-8 h-8" />,
    tech: ['Ma Phaleshu', 'Kada Chana', 'Detachment']
  },
  {
    name: 'Centered Motive',
    description: 'Ensuring that the desire for reward does not drive the action. The task itself becomes the sole purpose of the mind\'s focus.',
    proficiency: 100,
    icon: <Anchor className="w-8 h-8" />,
    tech: ['Ma Karma Phala', 'Hetuh', 'Motive']
  },
  {
    name: 'Disciplined Vigor',
    description: 'The rejection of inaction. True detachment is not laziness, but intense, purposeful movement performed with a calm, unattached spirit.',
    proficiency: 100,
    icon: <Activity className="w-8 h-8" />,
    tech: ['Ma Te Sango', 'Akarmani', 'Vitality']
  },
  {
    name: 'Equanimity',
    description: 'Maintaining a balanced state of mind in all circumstances. The ability to remain centered amidst the dualities of existence.',
    proficiency: 100,
    icon: <Scale className="w-8 h-8" />,
    tech: ['Yoga', 'Balance', 'Stability']
  },
  {
    name: 'Systemic Integrity',
    description: 'Treating the collective whole as the beneficiary of action. Moving beyond the self to serve the broader architecture of life.',
    proficiency: 100,
    icon: <Layers className="w-8 h-8" />,
    tech: ['Dharma', 'Unity', 'Impact']
  },
];

export const SkillsArsenal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const xTranslate = useTransform(scrollYProgress, [0, 1], ["0%", "-410%"]);
  const smoothX = useSpring(xTranslate, { stiffness: 50, damping: 25, restDelta: 0.001 });

  return (
    <div ref={containerRef} className="h-[500vh] relative bg-black">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        
        <div className="absolute top-[12%] left-0 w-full px-8 md:px-24 flex justify-between items-end z-20 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-lg md:text-xl font-bold uppercase leading-none tracking-tighter font-headline text-white/90">
              The Pillars of <br /> <span className="text-primary">Wisdom</span>
            </h2>
          </motion.div>
          
          <div className="hidden md:block text-right mb-4">
            <p className="text-muted-foreground font-mono text-[10px] uppercase tracking-[0.5em] mb-2">Structure of Action</p>
            <div className="flex gap-2 justify-end">
              <motion.div 
                className="h-[1px] bg-primary" 
                style={{ width: useTransform(scrollYProgress, [0, 1], ["0px", "120px"]) }}
              />
            </div>
          </div>
        </div>

        <motion.div 
          style={{ x: smoothX }} 
          className="flex gap-12 md:gap-24 px-8 md:px-[20vw] items-center whitespace-nowrap"
        >
          {pillars.map((skill, idx) => (
            <motion.div
              key={skill.name}
              className="relative w-[85vw] md:w-[450px] h-[65vh] flex-shrink-0 group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute -top-12 -left-6 text-7xl font-black text-white/[0.03] select-none pointer-events-none group-hover:text-primary/[0.08] transition-colors duration-700 font-headline">
                {String(idx + 1).padStart(2, '0')}
              </div>

              <div className="h-full w-full bg-card/40 backdrop-blur-3xl rounded-[2rem] border border-white/5 p-8 md:p-12 flex flex-col justify-between hover:border-primary/40 transition-all duration-700 shadow-2xl overflow-hidden whitespace-normal">
                
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/[0.02] rounded-full blur-[80px] group-hover:bg-white/[0.05] transition-all duration-1000" />

                <div>
                  <div className="mb-8 p-4 w-fit rounded-2xl bg-white/5 border border-white/5 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-black transition-all duration-500">
                    {skill.icon}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black font-headline tracking-tighter uppercase mb-4 text-white">
                    {skill.name}
                  </h3>
                  <p className="text-muted-foreground text-xs md:text-sm leading-relaxed font-medium mb-8">
                    {skill.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {skill.tech.map(t => (
                      <span key={t} className="text-[8px] font-mono uppercase tracking-widest px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/40">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em]">Spiritual Alignment</span>
                    <span className="text-2xl font-black font-headline text-primary">{skill.proficiency}%</span>
                  </div>
                  <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="absolute bottom-10 left-0 pointer-events-none select-none overflow-hidden w-full opacity-[0.02]">
          <motion.span 
            style={{ x: useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]) }}
            className="text-[10vw] font-black text-white font-headline whitespace-nowrap leading-none block"
          >
            KARMANYEVADHIKARASTE
          </motion.span>
        </div>
      </div>
    </div>
  );
};

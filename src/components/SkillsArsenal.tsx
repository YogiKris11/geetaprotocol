"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Layers, Terminal, Smartphone, Database, Globe, Palette, Cpu } from 'lucide-react';

const skills = [
  {
    name: 'Intentful React',
    description: 'Building interfaces with the intent of clarity. Every component is a step in the dharma of user experience, crafted for performance over vanity.',
    proficiency: 92,
    icon: <Globe className="w-8 h-8" />,
    tech: ['Server Components', 'App Router', 'Vercel']
  },
  {
    name: 'Disciplined TypeScript',
    description: 'Type-safety as a form of intellectual discipline. Ensuring the structure of reality is captured in the structure of the code.',
    proficiency: 87,
    icon: <Terminal className="w-8 h-8" />,
    tech: ['Advanced Types', 'Generics', 'Utility Types']
  },
  {
    name: 'Natively Actionable',
    description: 'Creating cross-platform fluid movements. Whether Mobile or Web, the action remains consistent, regardless of the deployment fruit.',
    proficiency: 90,
    icon: <Smartphone className="w-8 h-8" />,
    tech: ['Flutter', 'Dart', 'Riverpod']
  },
  {
    name: 'Stable Node.js',
    description: 'The foundation of the server-side. Building non-blocking architectures that handle requests with the equanimity of a centered mind.',
    proficiency: 82,
    icon: <Cpu className="w-8 h-8" />,
    tech: ['Express', 'Auth.js', 'WebSockets']
  },
  {
    name: 'Persistent Truths',
    description: 'Managing data ecosystems that persist through changes. Orchestrating the flow of information with structural integrity.',
    proficiency: 77,
    icon: <Database className="w-8 h-8" />,
    tech: ['Firestore', 'PostgreSQL', 'Redis']
  },
  {
    name: 'Cloud Infrastructure',
    description: 'Scaling systems into the ether. Utilizing the cloud as a canvas for duty-driven deployments and global impact.',
    proficiency: 85,
    icon: <Layers className="w-8 h-8" />,
    tech: ['Firebase', 'Docker', 'CI/CD Pipelines']
  },
  {
    name: 'Intuitive Design',
    description: 'Translating human emotion into digital discipline. Creating user journeys that are both elegant and ego-less.',
    proficiency: 89,
    icon: <Palette className="w-8 h-8" />,
    tech: ['Figma', 'Framer Motion', 'Shadcn UI']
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
              Technical <br /> <span className="text-accent">Sadhana</span>
            </h2>
          </motion.div>
          
          <div className="hidden md:block text-right mb-4">
            <p className="text-muted-foreground font-mono text-[10px] uppercase tracking-[0.5em] mb-2">Capabilities of Work</p>
            <div className="flex gap-2 justify-end">
              <motion.div 
                className="h-[1px] bg-accent" 
                style={{ width: useTransform(scrollYProgress, [0, 1], ["0px", "120px"]) }}
              />
            </div>
          </div>
        </div>

        <motion.div 
          style={{ x: smoothX }} 
          className="flex gap-12 md:gap-24 px-8 md:px-[20vw] items-center whitespace-nowrap"
        >
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              className="relative w-[85vw] md:w-[450px] h-[65vh] flex-shrink-0 group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute -top-12 -left-6 text-7xl font-black text-white/[0.03] select-none pointer-events-none group-hover:text-accent/[0.08] transition-colors duration-700 font-headline">
                {String(idx + 1).padStart(2, '0')}
              </div>

              <div className="h-full w-full bg-card/40 backdrop-blur-3xl rounded-[2rem] border border-white/5 p-8 md:p-12 flex flex-col justify-between hover:border-accent/40 transition-all duration-700 shadow-2xl overflow-hidden whitespace-normal">
                
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent/5 rounded-full blur-[80px] group-hover:bg-accent/10 transition-all duration-1000" />

                <div>
                  <div className="mb-8 p-4 w-fit rounded-2xl bg-white/5 border border-white/5 text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-black transition-all duration-500">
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
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em]">Execution Rating</span>
                    <span className="text-2xl font-black font-headline text-accent">{skill.proficiency}%</span>
                  </div>
                  <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent"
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

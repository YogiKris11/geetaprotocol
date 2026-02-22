"use client";

import React, { useRef } from 'react';
import { motion } from 'framer-motion';

export const FinalCTA: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="py-24 md:py-32 px-6 relative overflow-hidden bg-bg-primary">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="mb-12">
            <h2 className="text-4xl md:text-6xl font-bold font-hindi mb-8 leading-tight text-white/90">
              कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।<br />
              मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥
            </h2>
          </div>

          <h3 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-16 leading-none font-headline">
            Action. <br /> <span className="text-primary">Detach.</span> <br /> Peace.
          </h3>

          <p className="max-w-2xl mx-auto text-muted-foreground text-sm md:text-lg mb-16 leading-relaxed italic">
            "Your right is to action alone; never to its fruits at any time. Never should the fruits of actions be your motive; never let there be attachment to inaction in you." — Gita 2.47
          </p>
          
          <div className="p-8 border border-white/10 rounded-[3rem] bg-white/[0.02] backdrop-blur-sm max-w-3xl mx-auto">
            <p className="text-xs md:text-sm font-mono uppercase tracking-[0.5em] text-white/40 mb-4">The Final Truth</p>
            <p className="text-lg md:text-xl text-white font-medium">
              In the silence of detatched action, the truest self is revealed.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="mt-24 border-t border-border-subtle pt-12 flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto text-muted-foreground text-[10px] font-mono uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <p>© 2026 The Gita Protocol • Master of Action</p>
        </div>
        <div className="flex gap-4 items-center">
          <span>EQUANIMITY: 100%</span>
          <span className="opacity-30">|</span>
          <span>ATTACHMENT: 0.0%</span>
          <span className="opacity-30">|</span>
          <span className="text-primary font-bold">STEADFAST_ACTION</span>
        </div>
      </div>
    </section>
  );
};

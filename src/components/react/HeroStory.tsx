import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from './ui/Button';

export const HeroStory: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section 
      ref={containerRef} 
      className="relative h-[150vh] flex flex-col items-center pt-40 px-6"
    >
      <motion.div 
        style={{ scale: textScale, opacity, y }}
        className="sticky top-40 text-center max-w-5xl z-20"
      >
        <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-bold tracking-widest text-accent-primary uppercase mb-8">
          The Future of Digital Luxury
        </span>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] text-white mb-10">
          WE BUILD <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">
            CYBER LEGACIES
          </span>
        </h1>
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
          High-performance architectures meets uncompromising aesthetics. 
          Crafting digital experiences for the next era of the web.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Button variant="secondary" size="lg">Start Project</Button>
          <Button variant="outline" size="lg">Explore Portfolio</Button>
        </div>
      </motion.div>

      {/* Background Visual Element */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <motion.div 
          style={{ scale }}
          className="relative w-[80vw] h-[60vh] md:h-[80vh] rounded-[4rem] overflow-hidden border border-white/5 bg-[#050505]"
        >
          {/* Mock abstract visual - a glowing gradient or grid */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,245,255,0.15)_0%,transparent_70%)]" />
          <div className="absolute inset-0 opacity-20" 
               style={{ backgroundImage: 'linear-gradient(#ffffff05 1px, transparent 1px), linear-gradient(90deg, #ffffff05 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent-secondary/20 blur-[120px] rounded-full" />
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-text-muted"
      >
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent-primary to-transparent" />
      </motion.div>
    </section>
  );
};

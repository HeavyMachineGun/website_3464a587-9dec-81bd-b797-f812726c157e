import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import Button from '../base/Button';
import type { HeroData } from '../../config/schema';

interface HeroBlockProps {
  data: HeroData;
}

export default function HeroBlock({ data }: HeroBlockProps) {
  const Icon = (name: string) => {
    const LucideIcon = (LucideIcons as any)[name];
    return LucideIcon ? <LucideIcon className="w-6 h-6 md:w-8 md:h-8" /> : null;
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden"
    >
      {/* ── Background Effects ──────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-primary/10 blur-[100px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/10 blur-[100px] rounded-full animate-pulse"></div>
      </div>

      {/* Connection Paths (SVG) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        viewBox="0 0 800 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g strokeWidth="1" strokeDasharray="6 3">
          <path d="M150 100 L400 250" stroke="var(--color-accent-primary)" />
          <path d="M100 250 L400 250" stroke="var(--color-accent-primary)" />
          <path d="M150 400 L400 250" stroke="var(--color-accent-secondary)" />
          <path d="M650 100 L400 250" stroke="var(--color-accent-secondary)" />
          <path d="M700 250 L400 250" stroke="var(--color-accent-primary)" />
          <path d="M650 400 L400 250" stroke="var(--color-accent-primary)" />
        </g>
        <defs>
          <linearGradient id="grad-primary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-accent-primary)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--color-accent-primary)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--color-accent-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {data.badge && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-accent-primary mb-8 uppercase tracking-widest"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shadow-[0_0_8px_var(--color-accent-primary)]"></span>
            {data.badge}
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-5xl md:text-7xl lg:text-hero font-black mb-8 leading-[1.1] tracking-tighter text-white"
        >
          {data.title.replace(data.titleGradient || '', '')}
          {data.titleGradient && (
            <>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-primary via-white to-accent-secondary">
                {data.titleGradient}
              </span>
            </>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-text-secondary mb-12 leading-relaxed"
        >
          {data.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="glow" size="lg" href={data.ctaLink}>
            {data.ctaText}
            <LucideIcons.ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="ghost" size="lg">
            See Portfolio
          </Button>
        </motion.div>

        {/* ── Ecosystem Nodes ────────────────────────────── */}
        {data.nodes && (
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {data.nodes.map((node, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="group flex flex-col items-center gap-3"
              >
                <div className="w-16 h-16 rounded-2xl bg-background-elevated border border-border-default flex items-center justify-center backdrop-blur-md group-hover:border-accent-primary/50 transition-all duration-500 hover:scale-110 shadow-glow">
                  <div className={`text-${node.color}-primary`}>
                    {Icon(node.icon)}
                  </div>
                </div>
                <span className="text-xs font-mono text-text-secondary uppercase tracking-widest whitespace-nowrap">
                  {node.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}


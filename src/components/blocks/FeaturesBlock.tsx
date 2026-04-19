import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import type { LandingData } from '../../config/schema';

type FeaturesData = LandingData['features'];

interface FeaturesBlockProps {
  data: FeaturesData;
}

export default function FeaturesBlock({ data }: FeaturesBlockProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const Icon = (name?: string) => {
    if (!name) return null;
    const LucideIcon = (LucideIcons as any)[name];
    return LucideIcon ? <LucideIcon className="w-5 h-5 md:w-6 md:h-6" /> : null;
  };

  const handleScroll = () => {
    if (data.type !== 'carousel' || !scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    if (window.innerWidth >= 1024) return;

    const scrollLeft = container.scrollLeft;
    const card = container.children[0] as HTMLElement;
    if (!card) return;

    const gap = 24;
    const cardFullWidth = card.offsetWidth + gap;
    const index = Math.round(scrollLeft / cardFullWidth);

    if (index !== activeIndex && index >= 0 && index < data.items.length) {
      setActiveIndex(index);
    }
  };

  return (
    <section id="features" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* ── Header ─────────────────────────────────────── */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent-primary text-sm font-black tracking-widest uppercase mb-4"
          >
            {data.type === 'carousel' ? 'Solutions' : 'Capabilities'}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6"
          >
            {data.title || 'Advanced Ecosystem'}
          </motion.h2>
        </div>

        {/* ── CAROUSEL MODE ──────────────────────────────── */}
        {data.type === 'carousel' && (
          <div className="relative">
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="flex lg:grid lg:grid-cols-3 overflow-x-auto snap-x snap-mandatory lg:overflow-visible lg:snap-none w-[100vw] lg:w-full -mx-6 px-6 lg:mx-0 lg:px-0 gap-6 pb-12 [&::-webkit-scrollbar]:hidden"
            >
              {data.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  className={`relative group rounded-3xl flex flex-col p-8 transition-all duration-500 w-[85vw] shrink-0 snap-center sm:w-[400px] lg:w-auto lg:shrink border ${
                    activeIndex === index
                      ? 'bg-white/10 border-accent-primary/50 shadow-glow'
                      : 'bg-white/5 border-white/10 opacity-60 lg:opacity-100 hover:bg-white/10'
                  }`}
                >
                  <div className="mb-6">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-glow"
                      style={{
                        backgroundColor: `${item.accentColor || 'var(--color-accent-primary)'}20`,
                        color: item.accentColor || 'var(--color-accent-primary)',
                      }}
                    >
                      {Icon(item.icon)}
                    </div>
                    {item.badge && (
                      <span className="text-[10px] font-black uppercase tracking-widest text-accent-primary/80 mb-2 block">
                        {item.badge}
                      </span>
                    )}
                    <h3 className="text-2xl font-black text-white tracking-tighter uppercase mb-3">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  {item.features && (
                    <ul className="space-y-3 mb-8 flex-grow">
                      {item.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-3 text-xs text-text-primary/70">
                          <LucideIcons.Check
                            className="w-4 h-4 shrink-0"
                            style={{ color: item.accentColor || 'var(--color-accent-primary)' }}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.ctaText && (
                    <a
                      href={item.ctaLink || '#'}
                      className="mt-auto block text-center py-3 rounded-xl bg-white/10 text-white font-black text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                    >
                      {item.ctaText}
                    </a>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Mobile Indicators */}
            <div className="flex justify-center gap-2 lg:hidden">
              {data.items.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === i ? 'w-6 bg-accent-primary' : 'w-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── TABS MODE ──────────────────────────────────── */}
        {data.type === 'tabs' && (
          <div className="flex flex-col gap-12">
            {/* Tab Nav */}
            <div className="flex flex-wrap justify-center gap-3">
              {data.items.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(index)}
                  className={`px-6 py-3 rounded-2xl border font-black text-xs uppercase tracking-widest transition-all duration-300 relative ${
                    activeIndex === index
                      ? 'border-accent-primary/50 bg-white/5 text-white shadow-glow'
                      : 'border-white/5 text-white/40 hover:text-white/60'
                  }`}
                >
                  {activeIndex === index && (
                    <motion.div
                      layoutId="activeTabGlow"
                      className="absolute inset-0 rounded-2xl bg-accent-primary/10 blur-md -z-10"
                    />
                  )}
                  {item.title}
                </button>
              ))}
            </div>

            {/* Display Area */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                {/* Content */}
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-primary/10 border border-accent-primary/20 text-[10px] font-black uppercase tracking-widest mb-6">
                    {data.items[activeIndex].badge}
                  </div>
                  <h3 className="text-4xl font-black text-white tracking-tighter mb-4 uppercase">
                    {data.items[activeIndex].title}
                  </h3>
                  <p className="text-text-secondary italic font-bold mb-6">
                    {data.items[activeIndex].tagline}
                  </p>
                  <p className="text-text-primary/70 text-lg leading-relaxed mb-8">
                    {data.items[activeIndex].description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {data.items[activeIndex].features?.map((f, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5"
                      >
                        <LucideIcons.CheckCircle2 className="w-5 h-5 text-accent-primary" />
                        <span className="text-xs font-bold text-white/80">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual "Mockup" Area */}
                <div className="relative aspect-[4/3] rounded-[2rem] bg-white/5 border border-white/10 overflow-hidden shadow-2xl backdrop-blur-sm group">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 to-transparent" />
                  {/* Browser Bar Mock */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-red-500/40" />
                      <div className="w-2 h-2 rounded-full bg-yellow-500/40" />
                      <div className="w-2 h-2 rounded-full bg-green-500/40" />
                    </div>
                  </div>
                  <div className="p-8 flex items-center justify-center h-full">
                    <div
                      className="text-accent-primary opacity-20 group-hover:opacity-40 transition-opacity duration-1000 scale-[3]"
                    >
                      {Icon(data.items[activeIndex].icon)}
                    </div>
                  </div>
                  {/* Background Glow */}
                  <div className="absolute -inset-20 bg-accent-primary/5 blur-[100px] -z-10 rounded-full" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}


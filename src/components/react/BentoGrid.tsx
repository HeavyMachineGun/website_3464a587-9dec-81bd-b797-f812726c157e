import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { ArrowUpRight, Zap, Shield, Cpu, Layers, Globe } from 'lucide-react';

export const BentoGrid: React.FC = () => {
  const items = [
    {
      title: "Neural Architectures",
      description: "Optimized for the next generation of digital experiences.",
      className: "md:col-span-2 md:row-span-2",
      icon: <Cpu className="w-8 h-8 text-accent-primary" />,
      glow: true
    },
    {
      title: "Edge Performance",
      description: "Sub-millisecond latency worldwide.",
      className: "md:col-span-1 md:row-span-1",
      icon: <Zap className="w-6 h-6 text-yellow-400" />
    },
    {
      title: "Deep Security",
      description: "Zero-trust protocols by default.",
      className: "md:col-span-1 md:row-span-1",
      icon: <Shield className="w-6 h-6 text-green-400" />
    },
    {
      title: "Global Distribution",
      description: "Instant synchronization across 40+ regions.",
      className: "md:col-span-1 md:row-span-1",
      icon: <Globe className="w-6 h-6 text-blue-400" />
    },
    {
      title: "Luxury Aesthetics",
      description: "Design that commands attention and premium brand positioning.",
      className: "md:col-span-1 md:row-span-2",
      icon: <Layers className="w-8 h-8 text-accent-secondary" />
    },
    {
      title: "Real-time Metrics",
      description: "Integrated observability for peak performance.",
      className: "md:col-span-1 md:row-span-1",
      icon: <ArrowUpRight className="w-6 h-6 text-purple-400" />
    }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-6">MODULAR <span className="text-accent-primary">EXCELLENCE</span></h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Every component is engineered for scale and visual impact.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[180px]">
        {items.map((item, index) => (
          <Card 
            key={index} 
            className={item.className}
            glow={item.glow}
          >
            <div className="flex flex-col h-full">
              <div className="mb-auto p-2 bg-white/5 w-fit rounded-xl border border-white/10">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

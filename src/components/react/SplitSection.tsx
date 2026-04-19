import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';

export const SplitSection: React.FC = () => {
  const features = [
    {
      title: "Visionary Strategy",
      description: "We align your digital presence with high-level business goals, ensuring every pixel serves a purpose in your growth trajectory.",
      color: "from-blue-500/20"
    },
    {
      title: "Technical Dominance",
      description: "Leveraging the most advanced stacks in the world to deliver speed that feels like magic and security that feels like a fortress.",
      color: "from-accent-primary/20"
    },
    {
      title: "Artistic Precision",
      description: "Design is not just how it looks, but how it makes the user feel. We create emotional connections through visual excellence.",
      color: "from-accent-secondary/20"
    }
  ];

  return (
    <section className="relative px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row">
        
        {/* Left Column: Fixed Content */}
        <div className="md:w-1/2 md:h-screen sticky top-0 flex flex-col justify-center py-24 md:pr-20">
          <span className="text-accent-primary font-bold tracking-[0.3em] uppercase text-xs mb-6">Execution</span>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tighter">
            DYNAMIC <br />
            <span className="text-text-muted">PRECISION.</span>
          </h2>
          <p className="text-text-secondary text-lg mb-10 leading-relaxed">
            Our methodology is built on three core pillars that define the standard of digital luxury. Scroll to explore our workflow depth.
          </p>
          <div className="flex">
            <Button variant="outline">Learn More</Button>
          </div>
        </div>

        {/* Right Column: Scrollable Content */}
        <div className="md:w-1/2 flex flex-col gap-12 py-24">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0.3, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8 }}
              className={`p-12 rounded-[2.5rem] bg-gradient-to-br ${feature.color} to-transparent border border-white/5 backdrop-blur-3xl min-h-[400px] flex flex-col justify-center`}
            >
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center font-bold text-white mb-8">
                0{i + 1}
              </div>
              <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-text-secondary text-lg leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
          
          <div className="h-[20vh]" /> {/* Bottom Padding for scroll ending */}
        </div>

      </div>
    </section>
  );
};

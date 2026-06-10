import React from 'react';
import { motion } from 'framer-motion';
import { Code2, MonitorPlay, Zap, Accessibility } from 'lucide-react';

const features = [
  {
    title: 'Three.js / WebGL',
    description: 'Performant, responsive 3D scenes using @react-three/fiber with custom geometries, dynamic materials, and frame-synced updates.',
    icon: MonitorPlay
  },
  {
    title: 'Motion Design',
    description: 'Purposeful, physical animation with Framer Motion, layered to create spatial hierarchy and guide user attention.',
    icon: Zap
  },
  {
    title: 'TypeScript Architecture',
    description: 'Strict type safety across the stack. Modular components, clear data boundaries, and decoupled presentation logic.',
    icon: Code2
  },
  {
    title: 'Accessibility First',
    description: 'Reduced motion fallbacks, semantic HTML, keyboard focus management, and ARIA roles for inclusive experiences.',
    icon: Accessibility
  }
];

export function FeaturePanel() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl font-bold text-foreground mb-4">Technical Craft</h2>
          <p className="text-muted-foreground text-lg">
            This portfolio page is a standalone showcase of modern frontend engineering, demonstrating the technical rigor required for enterprise SaaS.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex gap-4"
              data-testid={`feature-${feature.title.toLowerCase().replace(/\W+/g, '-')}`}
            >
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-primary shadow-sm">
                  <feature.icon size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
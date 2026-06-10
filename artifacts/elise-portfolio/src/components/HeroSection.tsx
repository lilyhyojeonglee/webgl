import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WorkflowOrbScene } from './WorkflowOrbScene';
import { InfoCard } from './InfoCard';
import { workflows } from '../data/workflowData';

export function HeroSection() {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const activeWorkflow = activeNodeId ? workflows.find(w => w.id === activeNodeId) || null : null;

  return (
    <section className="relative w-full h-[100dvh] bg-background flex flex-col md:flex-row overflow-hidden">
      
      {/* Background radial gradient glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_60%_50%,hsl(217_91%_60%_/_0.08),transparent)]" />

      {/* Left Column: Copy */}
      <div className="w-full md:w-[45%] h-auto md:h-full flex flex-col justify-center px-6 pt-24 pb-8 md:px-12 lg:px-24 z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-secondary/50 border border-border text-xs font-medium text-muted-foreground uppercase tracking-wider backdrop-blur-sm" data-testid="badge-portfolio">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Design Engineer Portfolio
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight tracking-tight mb-6">
            AI That Works <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">For Everyone</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg mb-8">
            EliseAI coordinates housing and healthcare workflows — so residents and providers never have to.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20" data-testid="btn-demo">
              Explore Workflows
            </button>
            <button className="px-6 py-3 rounded-lg bg-card border border-border text-card-foreground font-medium transition-colors hover:bg-secondary active:bg-secondary/80" data-testid="btn-about">
              About Implementation
            </button>
          </div>
        </motion.div>
      </div>

      {/* Right Column: 3D Scene */}
      <div className="w-full md:w-[55%] h-full min-h-[50vh] relative z-0">
        <WorkflowOrbScene 
          onNodeHover={setHoveredNodeId}
          onNodeClick={setActiveNodeId}
          activeNodeId={activeNodeId}
        />
        <InfoCard 
          workflow={activeWorkflow}
          onClose={() => setActiveNodeId(null)}
        />
      </div>

    </section>
  );
}
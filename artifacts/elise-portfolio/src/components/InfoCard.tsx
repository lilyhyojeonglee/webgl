import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { WorkflowItem } from '../data/workflowData';

interface InfoCardProps {
  workflow: WorkflowItem | null;
  onClose: () => void;
}

export function InfoCard({ workflow, onClose }: InfoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && workflow) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [workflow, onClose]);

  useEffect(() => {
    if (workflow && cardRef.current) {
      cardRef.current.focus();
    }
  }, [workflow]);

  return (
    <AnimatePresence>
      {workflow && (
        <motion.div
          ref={cardRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-card-title"
          tabIndex={-1}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute bottom-6 left-6 right-6 md:left-auto md:right-12 md:bottom-12 md:w-80 bg-card border border-border rounded-xl shadow-2xl overflow-hidden outline-none z-50"
          data-testid={`info-card-${workflow.id}`}
        >
          <div 
            className="h-1 w-full" 
            style={{ backgroundColor: workflow.color }} 
          />
          <div className="p-6 relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              aria-label="Close dialog"
              data-testid="btn-close-infocard"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-3 mb-3">
              <div 
                className="p-2 rounded-lg bg-background border border-border"
                style={{ color: workflow.color }}
              >
                <workflow.icon size={24} />
              </div>
              <h3 id="info-card-title" className="text-lg font-semibold text-card-foreground">
                {workflow.label}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {workflow.description}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
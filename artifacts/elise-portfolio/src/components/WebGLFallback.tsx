import { motion } from "framer-motion";
import { workflows } from "../data/workflowData";
import { useState } from "react";
import { InfoCard } from "./InfoCard";

const RADIUS = 130;
const CENTER = 180;

export function WebGLFallback({
  onNodeClick,
}: {
  onNodeClick?: (id: string | null) => void;
}) {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const activeWorkflow =
    activeNodeId ? workflows.find((w) => w.id === activeNodeId) ?? null : null;

  const handleNodeClick = (id: string) => {
    setActiveNodeId(id);
    onNodeClick?.(id);
  };

  const handleClose = () => {
    setActiveNodeId(null);
    onNodeClick?.(null);
  };

  return (
    <div
      className="w-full h-full min-h-[400px] flex items-center justify-center relative"
      data-testid="workflow-orb-fallback"
      aria-label="AI workflow visualization"
      role="img"
    >
      <svg
        viewBox="0 0 360 360"
        width="100%"
        height="100%"
        style={{ maxWidth: 420, maxHeight: 420 }}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="orbGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="orbCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="nodeGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer glow halo */}
        <circle cx={CENTER} cy={CENTER} r={56} fill="url(#orbGrad)" opacity={0.5} />

        {/* Connection lines */}
        {workflows.map((wf, i) => {
          const angle = (i / workflows.length) * 2 * Math.PI - Math.PI / 2;
          const nx = CENTER + RADIUS * Math.cos(angle);
          const ny = CENTER + RADIUS * Math.sin(angle);
          return (
            <line
              key={wf.id + "-line"}
              x1={CENTER}
              y1={CENTER}
              x2={nx}
              y2={ny}
              stroke={wf.color}
              strokeWidth={activeNodeId === wf.id ? 1.5 : 0.8}
              strokeOpacity={activeNodeId === wf.id ? 0.8 : 0.25}
              strokeDasharray="4 4"
            />
          );
        })}

        {/* Central orb core */}
        <circle cx={CENTER} cy={CENTER} r={36} fill="url(#orbCore)" filter="url(#glow)" />
        <circle cx={CENTER} cy={CENTER} r={28} fill="#3b82f6" opacity={0.15} />

        {/* Nodes */}
        {workflows.map((wf, i) => {
          const angle = (i / workflows.length) * 2 * Math.PI - Math.PI / 2;
          const nx = CENTER + RADIUS * Math.cos(angle);
          const ny = CENTER + RADIUS * Math.sin(angle);
          const isActive = activeNodeId === wf.id;

          return (
            <g
              key={wf.id}
              onClick={() => handleNodeClick(wf.id)}
              style={{ cursor: "pointer" }}
              data-testid={`node-${wf.id}`}
              role="button"
              aria-label={`Workflow: ${wf.label}`}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleNodeClick(wf.id)}
            >
              <circle
                cx={nx}
                cy={ny}
                r={isActive ? 14 : 10}
                fill={wf.color}
                opacity={0.2}
                filter="url(#nodeGlow)"
              />
              <circle
                cx={nx}
                cy={ny}
                r={isActive ? 9 : 7}
                fill={wf.color}
                opacity={isActive ? 1 : 0.85}
                filter="url(#nodeGlow)"
              />
            </g>
          );
        })}
      </svg>

      {/* Node labels as HTML overlays */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {workflows.map((wf, i) => {
          const angle = (i / workflows.length) * 2 * Math.PI - Math.PI / 2;
          const pct = 50 + (RADIUS / 360) * 100 * Math.cos(angle);
          const pctY = 50 + (RADIUS / 360) * 100 * Math.sin(angle);
          const isRight = Math.cos(angle) > 0.1;
          const isLeft = Math.cos(angle) < -0.1;

          return (
            <div
              key={wf.id + "-label"}
              className="absolute text-xs font-medium text-muted-foreground whitespace-nowrap"
              style={{
                left: `${pct}%`,
                top: `${pctY}%`,
                transform: `translate(${isRight ? "8px" : isLeft ? "calc(-100% - 8px)" : "-50%"}, -50%)`,
                color: wf.color,
                opacity: 0.8,
              }}
            >
              {wf.label}
            </div>
          );
        })}
      </div>

      {/* Pulsing animation overlay on the orb */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 72,
          height: 72,
          top: "50%",
          left: "50%",
          marginLeft: -36,
          marginTop: -36,
          border: "1px solid #3b82f6",
          opacity: 0.3,
        }}
        animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Info card */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="relative w-full h-full pointer-events-auto">
          <InfoCard workflow={activeWorkflow} onClose={handleClose} />
        </div>
      </div>
    </div>
  );
}

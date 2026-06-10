import React, { useRef, useState, Component, ErrorInfo, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { workflows } from '../data/workflowData';
import { WorkflowNode } from './WorkflowNode';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { WebGLFallback } from './WebGLFallback';

interface SceneProps {
  onNodeHover: (id: string | null) => void;
  onNodeClick: (id: string | null) => void;
  activeNodeId: string | null;
}

// Error boundary to catch WebGL context failures gracefully
interface ErrorBoundaryState { hasError: boolean }
class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): ErrorBoundaryState { return { hasError: true }; }
  componentDidCatch(_err: Error, _info: ErrorInfo) { /* silently caught */ }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function SceneContent({ onNodeHover, onNodeClick, activeNodeId }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const handleHover = (id: string | null) => {
    setHoveredNodeId(id);
    onNodeHover(id);
  };

  const handleClick = (id: string) => {
    onNodeClick(id);
  };

  useFrame((_, delta) => {
    if (!reducedMotion && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  const origin = new THREE.Vector3(0, 0, 0);

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#3b82f6" />

      {/* Central Orb */}
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#080b14"
          emissive="#3b82f6"
          emissiveIntensity={0.5}
          roughness={0.4}
          metalness={0.9}
        />
      </mesh>

      {/* Simulated glow — slightly larger transparent sphere behind the core */}
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Orbiting Nodes and their connection lines */}
      {workflows.map((wf, idx) => (
        <NodeWithLine
          key={wf.id}
          workflow={wf}
          index={idx}
          totalCount={workflows.length}
          isActive={activeNodeId === wf.id}
          isHovered={hoveredNodeId === wf.id}
          onHover={handleHover}
          onClick={handleClick}
          reducedMotion={reducedMotion}
          origin={origin}
        />
      ))}
    </group>
  );
}

function NodeWithLine({
  workflow, index, totalCount, isActive, isHovered, onHover, onClick, reducedMotion, origin,
}: {
  workflow: (typeof workflows)[0];
  index: number;
  totalCount: number;
  isActive: boolean;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
  reducedMotion: boolean;
  origin: THREE.Vector3;
}) {
  const posRef = useRef(new THREE.Vector3());
  const [linePoints, setLinePoints] = useState<[THREE.Vector3, THREE.Vector3]>([
    origin,
    new THREE.Vector3(),
  ]);

  useFrame(() => {
    if (posRef.current.lengthSq() > 0) {
      setLinePoints([origin, posRef.current.clone()]);
    }
  });

  return (
    <>
      <WorkflowNode
        workflow={workflow}
        index={index}
        totalCount={totalCount}
        isActive={isActive}
        isHovered={isHovered}
        onHover={onHover}
        onClick={onClick}
        reducedMotion={reducedMotion}
        positionRef={posRef}
      />
      <Line
        points={linePoints}
        color={workflow.color}
        lineWidth={1}
        transparent
        opacity={isActive || isHovered ? 0.6 : 0.2}
      />
    </>
  );
}

/** Probe WebGL availability synchronously before mounting the Canvas. */
function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function WorkflowOrbScene({ onNodeHover, onNodeClick, activeNodeId }: SceneProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [webglOk] = useState(() => isWebGLAvailable());

  if (!webglOk) {
    return <WebGLFallback onNodeClick={onNodeClick} />;
  }

  return (
    <div
      className="w-full h-full min-h-[400px]"
      role={reducedMotion ? 'img' : undefined}
      aria-label={reducedMotion ? 'Interactive AI workflow visualization' : undefined}
      data-testid="workflow-orb-scene"
    >
      <WebGLErrorBoundary fallback={<WebGLFallback onNodeClick={onNodeClick} />}>
        <Canvas
          gl={{ antialias: true, alpha: true }}
          camera={{ position: [0, 1.5, 8], fov: 50 }}
        >
          <React.Suspense fallback={null}>
            <SceneContent
              onNodeHover={onNodeHover}
              onNodeClick={onNodeClick}
              activeNodeId={activeNodeId}
            />
          </React.Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

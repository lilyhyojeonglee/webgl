import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WorkflowItem } from '../data/workflowData';

interface WorkflowNodeProps {
  workflow: WorkflowItem;
  index: number;
  totalCount: number;
  isActive: boolean;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
  reducedMotion: boolean;
  positionRef: React.MutableRefObject<THREE.Vector3>;
}

export function WorkflowNode({
  workflow,
  index,
  totalCount,
  isActive,
  isHovered,
  onHover,
  onClick,
  reducedMotion,
  positionRef
}: WorkflowNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  
  const orbitParams = useMemo(() => {
    const radius = 2.2 + Math.random() * 1.6; // 2.2 to 3.8
    const speed = 0.15 + Math.random() * 0.3; // 0.15 to 0.45
    const angleOffset = (index / totalCount) * Math.PI * 2;
    const yTilt = (Math.random() - 0.5) * 1.5;
    return { radius, speed, angleOffset, yTilt };
  }, [index, totalCount]);

  const timeRef = useRef(orbitParams.angleOffset);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    if (!reducedMotion) {
      timeRef.current += delta * orbitParams.speed;
    }

    const x = Math.cos(timeRef.current) * orbitParams.radius;
    const z = Math.sin(timeRef.current) * orbitParams.radius;
    const y = Math.sin(timeRef.current) * orbitParams.yTilt;

    meshRef.current.position.set(x, y, z);
    positionRef.current.set(x, y, z);

    if (!reducedMotion) {
      const baseScale = 1;
      const pulse = 0.1 * Math.sin(state.clock.elapsedTime * 2 + index);
      const scale = baseScale + pulse;
      meshRef.current.scale.set(scale, scale, scale);
    }
    
    if (materialRef.current) {
      const targetIntensity = isActive || isHovered ? 2.5 : 1.0;
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        materialRef.current.emissiveIntensity,
        targetIntensity,
        0.1
      );
    }
  });

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    onHover(workflow.id);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    onHover(null);
    document.body.style.cursor = 'auto';
  };

  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    onClick(workflow.id);
  };

  return (
    <mesh
      ref={meshRef}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onPointerDown={handlePointerDown}
    >
      <sphereGeometry args={[0.18, 16, 16]} />
      <meshStandardMaterial
        ref={materialRef}
        color={workflow.color}
        emissive={workflow.color}
        emissiveIntensity={1}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}
import React, { useRef } from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';

// CubeMatrix 3D Architecture Visualization
// Using CSS 3D transforms (no Three.js dependency)
// Interview Answers:
// - Title: "Kubernetes Cluster Architecture"
// - Objects: Cluster container, 3 nodes, 6 pods, service mesh
// - Camera: Orbit around Y axis
// - Reveal: assemble (objects fly in)
// - Duration: 6 seconds

const FRAMES = 180;
const COLORS = {
  bg: '#0a0a0f',
  cluster: '#1e293b',
  node: '#3b82f6',
  pod: '#10b981',
  service: '#f59e0b',
  cache: '#8b5cf6',
  mesh: '#06b6d4',
  text: '#f8fafc',
  muted: '#64748b',
};

interface Cube3DProps {
  x: number;
  y: number;
  z: number;
  width: number;
  height: number;
  depth: number;
  color: string;
  delay: number;
  label?: string;
  opacity?: number;
  wireframe?: boolean;
}

const Cube3D: React.FC<Cube3DProps & { frame: number }> = ({ x, y, z, width, height, depth, color, delay, label, opacity = 1, wireframe = false, frame }) => {
  const progress = spring({ frame, fps: 30, delay, config: { damping: 15 } });
  const clamped = Math.min(progress, 1);
  
  // Fly-in from above
  const startY = y + 200;
  const currentY = interpolate(progress, [0, 1], [startY, y]);
  
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${currentY}%`,
    width: `${width}%`,
    height: `${height}%`,
    backgroundColor: wireframe ? 'transparent' : color,
    border: wireframe ? `2px dashed ${color}` : 'none',
    opacity: opacity * clamped,
    transform: `perspective(800px) rotateX(${wireframe ? 15 : 20}deg) rotateY(${wireframe ? 30 : 45}deg)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: label ? 10 : 0,
    color: COLORS.text,
    fontWeight: 600,
    boxShadow: wireframe ? 'none' : `0 4px 20px ${color}40`,
    transition: 'all 0.1s',
  };
  
  return (
    <div style={style}>
      {label && <span style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>{label}</span>}
    </div>
  );
};

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  
  return (
    <AbsoluteFill style={{ background: COLORS.bg, overflow: 'hidden' }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(${COLORS.cluster}22 1px, transparent 1px),
          linear-gradient(90deg, ${COLORS.cluster}22 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        opacity: 0.5,
      }} />
      
      {/* Title */}
      <div style={{
        position: 'absolute',
        top: 30,
        left: 50,
        color: COLORS.text,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 24,
        fontWeight: 600,
        opacity: frame > 20 ? 1 : 0,
        transition: 'opacity 0.5s',
      }}>
        Kubernetes Cluster
      </div>
      <div style={{
        position: 'absolute',
        top: 60,
        left: 50,
        color: COLORS.muted,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 14,
        opacity: frame > 35 ? 1 : 0,
        transition: 'opacity 0.5s',
      }}>
        Container Orchestration Architecture
      </div>
      
      {/* 3D Scene Container */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '60%',
        height: '50%',
        transform: 'translate(-50%, -50%) perspective(1000px)',
      }}>
        {/* Cluster boundary (outer) */}
        <Cube3D
          x={35}
          y={25}
          z={0}
          width={30}
          height={50}
          depth={20}
          color={COLORS.cluster}
          delay={0}
          label="CLUSTER"
          opacity={0.15}
          wireframe={true}
          frame={frame}
        />
        
        {/* Node 1 */}
        <Cube3D
          x={15}
          y={30}
          z={0}
          width={8}
          height={25}
          depth={8}
          color={COLORS.node}
          delay={20}
          label="NODE 1"
          frame={frame}
        />
        
        {/* Node 2 */}
        <Cube3D
          x={46}
          y={30}
          z={0}
          width={8}
          height={25}
          depth={8}
          color={COLORS.node}
          delay={35}
          label="NODE 2"
          frame={frame}
        />
        
        {/* Node 3 */}
        <Cube3D
          x={77}
          y={30}
          z={0}
          width={8}
          height={25}
          depth={8}
          color={COLORS.node}
          delay={50}
          label="NODE 3"
          frame={frame}
        />
        
        {/* Pods on Node 1 */}
        <Cube3D
          x={15}
          y={48}
          z={-2}
          width={4}
          height={8}
          depth={3}
          color={COLORS.pod}
          delay={80}
          frame={frame}
        />
        <Cube3D
          x={20}
          y={48}
          z={-2}
          width={4}
          height={8}
          depth={3}
          color={COLORS.pod}
          delay={90}
          frame={frame}
        />
        
        {/* Pods on Node 2 */}
        <Cube3D
          x={46}
          y={48}
          z={-2}
          width={4}
          height={8}
          depth={3}
          color={COLORS.pod}
          delay={100}
          frame={frame}
        />
        <Cube3D
          x={51}
          y={48}
          z={-2}
          width={4}
          height={8}
          depth={3}
          color={COLORS.pod}
          delay={110}
          frame={frame}
        />
        
        {/* Pods on Node 3 */}
        <Cube3D
          x={77}
          y={48}
          z={-2}
          width={4}
          height={8}
          depth={3}
          color={COLORS.pod}
          delay={120}
          frame={frame}
        />
        <Cube3D
          x={82}
          y={48}
          z={-2}
          width={4}
          height={8}
          depth={3}
          color={COLORS.pod}
          delay={130}
          frame={frame}
        />
        
        {/* Cache Layer */}
        <Cube3D
          x={46}
          y={60}
          z={0}
          width={12}
          height={6}
          depth={6}
          color={COLORS.cache}
          delay={145}
          frame={frame}
        />
        
        {/* Service Mesh (top) */}
        <Cube3D
          x={35}
          y={15}
          z={0}
          width={60}
          height={3}
          depth={15}
          color={COLORS.mesh}
          delay={155}
          opacity={0.4}
          wireframe={true}
          frame={frame}
        />
      </div>
      
      {/* Legend */}
      <div style={{
        position: 'absolute',
        bottom: 30,
        right: 40,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12,
      }}>
        {[
          { color: COLORS.node, label: 'Worker Nodes (3)' },
          { color: COLORS.pod, label: 'Application Pods (6)' },
          { color: COLORS.cache, label: 'Redis Cache' },
          { color: COLORS.mesh, label: 'Service Mesh' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: color }} />
            <span style={{ color: COLORS.muted }}>{label}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const CubeMatrixScene: React.FC = () => {
  return <Scene />;
};

export default CubeMatrixScene;

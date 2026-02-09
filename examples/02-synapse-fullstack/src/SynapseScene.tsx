import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill, Sequence } from 'remotion';

// Synapse - Full Stack Data Flow Visualization
// Interview Answers:
// - Title: "Full Stack Request Flow"
// - 7 nodes: Client → API Gateway → Auth → App → Cache → DB → Analytics
// - Edges: Request/response flow with data packets
// - Animation: sequential (left to right)
// - Duration: 8 seconds

const FRAMES = 240;
const WIDTH = 1920;
const HEIGHT = 1080;

const NODES = [
  { id: 'client', label: 'Client', type: 'client', x: 8, y: 45, color: '#8b5cf6', icon: '🖥' },
  { id: 'gateway', label: 'API Gateway', type: 'api', x: 22, y: 45, color: '#ef4444', icon: '🔀' },
  { id: 'auth', label: 'Auth Service', type: 'service', x: 36, y: 25, color: '#3b82f6', icon: '🔐' },
  { id: 'app', label: 'App Server', type: 'service', x: 36, y: 65, color: '#3b82f6', icon: '⚙' },
  { id: 'cache', label: 'Redis Cache', type: 'cache', x: 52, y: 45, color: '#06b6d4', icon: '⚡' },
  { id: 'db', label: 'PostgreSQL', type: 'database', x: 68, y: 65, color: '#10b981', icon: '🗄' },
  { id: 'analytics', label: 'Analytics', type: 'database', x: 68, y: 25, color: '#f59e0b', icon: '📊' },
];

const EDGES = [
  { from: 'client', to: 'gateway' },
  { from: 'gateway', to: 'auth', label: 'JWT Check' },
  { from: 'gateway', to: 'app' },
  { from: 'auth', to: 'app' },
  { from: 'app', to: 'cache', label: 'Cache' },
  { from: 'app', to: 'db', label: 'Query' },
  { from: 'db', to: 'app' },
  { from: 'app', to: 'analytics', label: 'Track' },
];

const Node: React.FC<{ node: typeof NODES[0]; progress: number }> = ({ node, progress }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${node.x}%`,
        top: `${node.y}%`,
        transform: 'translate(-50%, -50%)',
        opacity: progress,
        scale: interpolate(progress, [0, 1], [0.8, 1]),
      }}
    >
      <div
        style={{
          padding: '12px 20px',
          borderRadius: 10,
          background: `${node.color}22`,
          border: `2px solid ${node.color}88`,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 14,
          fontWeight: 500,
          color: '#f8fafc',
        }}
      >
        <span style={{ fontSize: 18 }}>{node.icon}</span>
        {node.label}
      </div>
    </div>
  );
};

const Edge: React.FC<{ edge: typeof EDGES[0]; startTime: number; duration: number; color: string }> = ({ edge, startTime, duration, color }) => {
  const fromNode = NODES.find(n => n.id === edge.from)!;
  const toNode = NODES.find(n => n.id === edge.to)!;
  
  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'visible',
      }}
    >
      <line
        x1={`${fromNode.x}%`}
        y1={`${fromNode.y}%`}
        x2={`${toNode.x}%`}
        y2={`${toNode.y}%`}
        stroke="#334155"
        strokeWidth={2}
        strokeDasharray="8 4"
      />
      {/* Animated data packet */}
      <DataPacket
        from={{ x: fromNode.x, y: fromNode.y }}
        to={{ x: toNode.x, y: toNode.y }}
        startTime={startTime}
        duration={duration}
        color={color}
      />
      {edge.label && (
        <text
          x={`${(fromNode.x + toNode.x) / 2}%`}
          y={`${(fromNode.y + toNode.y) / 2 - 3}%`}
          fill="#64748b"
          fontSize={11}
          fontFamily="'JetBrains Mono', monospace"
          textAnchor="middle"
        >
          {edge.label}
        </text>
      )}
    </svg>
  );
};

const DataPacket: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; startTime: number; duration: number; color: string }> = ({ from, to, startTime, duration, color }) => {
  const frame = useCurrentFrame();
  const progress = (frame - startTime) / duration;
  
  if (progress < 0 || progress > 1) return null;
  
  const x = interpolate(progress, [0, 1], [from.x, to.x]);
  const y = interpolate(progress, [0, 1], [from.y, to.y]);
  
  return (
    <circle cx={`${x}%`} cy={`${y}%`} r={6} fill={color} filter="url(#glow)" />
  );
};

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  
  // Node entry stagger
  const nodeProgresses = NODES.map((node, i) =>
    spring({ frame, fps: 30, delay: i * 12 + 20, config: { damping: 100 } })
  );
  
  return (
    <AbsoluteFill style={{ background: '#0a0a0f' }}>
      {/* Grid background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.3,
        }}
      />
      
      {/* SVG for edges */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {EDGES.map((edge, i) => {
          const fromNode = NODES.find(n => n.id === edge.from)!;
          const nodeIndex = NODES.findIndex(n => n.id === edge.from);
          const startTime = nodeIndex * 12 + 20 + 60;
          return (
            <Edge
              key={i}
              edge={edge}
              startTime={startTime}
              duration={20}
              color={NODES[nodeIndex].color}
            />
          );
        })}
      </svg>
      
      {/* Nodes */}
      {NODES.map((node, i) => (
        <Node key={node.id} node={node} progress={Math.min(nodeProgresses[i], 1)} />
      ))}
      
      {/* Title */}
      <div style={{
        position: 'absolute',
        top: 40,
        left: 60,
        color: '#f8fafc',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 32,
        fontWeight: 600,
        opacity: frame > 15 ? 1 : 0,
      }}>
        Full Stack Request Flow
      </div>
      
      {/* Legend */}
      <div style={{
        position: 'absolute',
        bottom: 40,
        left: 60,
        display: 'flex',
        gap: 24,
      }}>
        {[
          { color: '#8b5cf6', label: 'Client' },
          { color: '#ef4444', label: 'Gateway' },
          { color: '#3b82f6', label: 'Services' },
          { color: '#06b6d4', label: 'Cache' },
          { color: '#10b981', label: 'Database' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
            <span style={{ color: '#94a3b8', fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const SynapseScene: React.FC = () => {
  return <Scene />;
};

export default SynapseScene;

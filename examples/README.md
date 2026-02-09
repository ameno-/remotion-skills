# 🎬 Animation Examples

Ready-to-run Remotion projects with production-quality animations.

## 📁 Available Examples

| # | Name | Skill | What It Shows |
|---|------|-------|----------------|
| 01 | `cube-matrix-3d` | **CubeMatrix** | 3D Kubernetes cluster with nodes, pods, cache |
| 02 | `synapse-fullstack` | **Synapse** | Full-stack data flow (client → DB → analytics) |
| 03 | `promptstream-terminal` | **PromptStream** | Claude Code terminal installation |

## 🚀 Quick Start

```bash
cd examples/01-cube-matrix-3d

# Install dependencies
npm install

# Preview in browser
npm run dev

# Render to MP4
npm run build
```

## 📁 Each Example Contains

```
01-cube-matrix-3d/
├── package.json          # Dependencies & scripts
├── src/
│   ├── Root.tsx         # Composition root
│   └── CubeMatrixScene.tsx  # Full 3D animation
└── README.md
```

## 🎨 Design System

All examples use these tokens:

```typescript
const TOKENS = {
  bg: '#0a0a0f',
  accent: '#3b82f6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  fontMono: "'JetBrains Mono', monospace",
  fps: 30,
};
```

## 🔧 Requirements

- Node.js 18+
- npm or pnpm

## 📹 Output

Rendered MP4s go to `out/` directory:

```bash
npm run build
# Creates: out/SynapseDataFlow.mp4
```

# 🎬 DocVideo Skills

Funky, production-ready Remotion animations for documentation videos.

## 🎥 Demo Videos

| Animation | Preview | Description |
|-----------|---------|-------------|
| **🕸️ CubeMatrix** | ![CubeMatrix](demos/videos/cube-matrix.gif) | 3D Kubernetes cluster with nodes, pods, cache & service mesh |
| **🔗 Synapse** | ![Synapse](demos/videos/synapse.gif) | Full-stack request flow: Client → Gateway → Auth → App → Cache → DB → Analytics |
| **⌨️ PromptStream** | ![PromptStream](demos/videos/terminal.gif) | Terminal installation with Claude Code |

> Note: Videos are in `demos/videos/` directory

## 🎛️ The Skill Deck

8 animation skills with funky names:

| Skill | Purpose |
|-------|---------|
| **Synapse** | Animated architecture diagrams & data flows |
| **PromptStream** | Terminal/CLI sequences |
| **CaptionFlow** | Subtitle overlays |
| **MetricPulse** | Charts & data visualizations |
| **CubeMatrix** | 3D architecture visualizations |
| **MindSync** | Concept-to-analogy mappings |
| **ScreenFlow** | UI workflow demos |
| **SpotBeam** | Feature highlights |

## 🚀 Quick Start

Each skill is a one-off animation — answer prompts → get JSON props → use in Remotion.

```bash
# Pick a skill from skills/
# Read its SKILL.md for interview prompts
# Answer the questions → get your props JSON
# Copy into your Remotion project
```

## 📋 Skill Selection

| You Have... | Use This |
|------------|---------|
| Architecture diagrams | `Synapse` |
| CLI commands | `PromptStream` |
| Narration text | `CaptionFlow` |
| Metrics/benchmarks | `MetricPulse` |
| Layered systems | `CubeMatrix` |
| Abstract concepts | `MindSync` |
| UI walkthroughs | `ScreenFlow` |
| Feature lists | `SpotBeam` |

## 🎨 Design Tokens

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

## 📁 Project Structure

```
remotion-skills/
├── demos/videos/           # Demo animations
├── skills/                # Animation skills
│   ├── Synapse/SKILL.md
│   ├── PromptStream/SKILL.md
│   ├── CaptionFlow/SKILL.md
│   ├── MetricPulse/SKILL.md
│   ├── CubeMatrix/SKILL.md
│   ├── MindSync/SKILL.md
│   ├── ScreenFlow/SKILL.md
│   └── SpotBeam/SKILL.md
│
├── examples/              # Source code for demos
│   ├── 01-cube-matrix-3d/
│   ├── 02-synapse-fullstack/
│   └── 03-promptstream-terminal/
│
├── AGENTS.md             # Agent integration
└── CLAUDE.md             # Claude Code guide
```

## 🤖 Agent Integration

### Claude Code

See `CLAUDE.md` for skill usage patterns.

### Pi Messenger

See `AGENTS.md` for coordination patterns.

## 📦 One-Time Usage

Each skill is designed as a **one-off animation**:
1. Read the skill's SKILL.md
2. Answer the interview prompts
3. Get your props JSON output
4. Use in any Remotion project

No pipelines, no orchestrators — just copy-paste the animation code and customize.

## 📄 License

MIT

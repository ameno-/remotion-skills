# 🎬 DocVideo Skills

Funky Remotion animations. Each skill = one animation.

## 🎥 Demos

| Animation | Description |
|-----------|-------------|
| [CubeMatrix](skills/CubeMatrix/SKILL.md) | 3D Kubernetes cluster |
| [Synapse](skills/Synapse/SKILL.md) | Data flow diagrams |
| [PromptStream](skills/PromptStream/SKILL.md) | Terminal animations |

## 🎛️ The Deck

| Skill | Purpose |
|-------|---------|
| **Synapse** | Architecture diagrams & data flows |
| **PromptStream** | Terminal/CLI sequences |
| **CaptionFlow** | Subtitle overlays |
| **MetricPulse** | Charts & visualizations |
| **CubeMatrix** | 3D architecture |
| **MindSync** | Concept mappings |
| **ScreenFlow** | UI workflows |
| **SpotBeam** | Feature highlights |

## 🚀 Usage

1. Pick a skill
2. Answer interview prompts
3. Get JSON props
4. Use in your Remotion project

No pipelines. No orchestration. Just copy-paste.

## 📁 Structure

```
skills/
  Synapse/SKILL.md        # Data flows
  PromptStream/SKILL.md   # Terminals
  CaptionFlow/SKILL.md    # Subtitles
  MetricPulse/SKILL.md    # Charts
  CubeMatrix/SKILL.md     # 3D
  MindSync/SKILL.md      # Concepts
  ScreenFlow/SKILL.md    # UI demos
  SpotBeam/SKILL.md      # Features

examples/                   # Source code
  01-cube-matrix-3d/
  02-synapse-fullstack/
  03-promptstream-terminal/

demos/videos/              # Rendered MP4s
```

## 🤖 Agent Usage

See [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md) for integration patterns.

## 🎨 Tokens

```typescript
const TOKENS = {
  bg: '#0a0a0f',
  accent: '#3b82f6',
  success: '#10b981',
  fontMono: "'JetBrains Mono', monospace",
};
```

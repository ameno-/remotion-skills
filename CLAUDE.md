# CLAUDE.md

Guide for Claude Code when working with DocVideo Skills.

## Quick Reference

Each skill is a **one-off animation**. No pipelines, no orchestration.

| Your Task | Use Skill |
|-----------|----------|
| Architecture diagram | `Synapse` |
| Terminal animation | `PromptStream` |
| Subtitles | `CaptionFlow` |
| Charts/graphs | `MetricPulse` |
| 3D visualization | `CubeMatrix` |
| Concept explanation | `MindSync` |
| UI walkthrough | `ScreenFlow` |
| Feature highlights | `SpotBeam` |

## Usage Pattern

1. **Read** the skill's SKILL.md
2. **Interview** user for required props
3. **Output** JSON props
4. User **copies** into their Remotion project

## Example

```
User: "I need a terminal animation for installing claude code"

You: Read skills/PromptStream/SKILL.md, ask user for:
- Commands to animate
- Terminal theme
- Prompt style

Output JSON:
{
  "title": "Claude Code Install",
  "prompt": "~/ai $",
  "commands": [...],
  "theme": "dark"
}
```

## No Integration

These skills don't call each other. Each produces a single animation.

## File Locations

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
```

## Design Tokens

```typescript
const TOKENS = {
  bg: '#0a0a0f',
  accent: '#3b82f6',
  success: '#10b981',
  fontMono: "'JetBrains Mono', monospace",
};
```

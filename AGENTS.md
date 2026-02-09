# AGENTS.md

Integration guide for AI agents using pi-messenger.

## Overview

DocVideo Skills are **one-off animations** — not integrated pipelines. Each skill generates JSON props from interview answers that can be used in any Remotion project.

## Usage Pattern

```markdown
# For each animation request:
# 1. Read the skill's SKILL.md
# 2. Interview user for props
# 3. Output JSON for Remotion component
# 4. User copies into their project
```

## Skills Available

| Skill | Purpose |
|-------|---------|
| `Synapse` | Data flow diagrams |
| `PromptStream` | Terminal sequences |
| `CaptionFlow` | Subtitle overlays |
| `MetricPulse` | Charts |
| `CubeMatrix` | 3D visualizations |
| `MindSync` | Concept mappings |
| `ScreenFlow` | UI demos |
| `SpotBeam` | Feature highlights |

## Message Format

```javascript
// User asks for animation
{ request: "I need a terminal animation for npm install" }

// Agent response
{
  skill: "PromptStream",
  props: {
    title: "NPM Install",
    prompt: "~/project $",
    commands: [
      { input: "npm install", output: ["added 24 packages"] }
    ],
    theme: "dark"
  }
}
```

## No Workflow Coordination

These skills don't chain together. Each produces standalone JSON for a single animation.

## Reserved Files

None — skills are self-contained SKILL.md files with interview prompts.

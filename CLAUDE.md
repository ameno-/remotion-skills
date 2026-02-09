# CLAUDE.md

This file provides guidance for Claude Code when working with docvideo-skills.

## Project Overview

docvideo-skills generates animated documentation videos using Remotion. It transforms technical documentation into professional video animations with 10 modular skills (3 orchestrators + 7 animation skills).

## Key Commands

```bash
# Analyze documentation and generate scene manifest
analyze-docs [doc-source] [max-duration]

# Run full video pipeline
docvideo-pipeline [documentation-url-or-path]

# Create expert plan for documentation video
docvideo-plan [documentation-description]

# Build Remotion components from specification
docvideo-build [path-to-spec]
```

## Architecture

```
Documentation Input
        ↓
┌───────────────────┐
│ doc-analyzer      │ ← Parse docs → Scene Manifest
│ (High-Level)      │
└────────┬──────────┘
         ↓
┌───────────────────┐
│ scene-router      │ ← Route to Skills → Enriched Manifest
│ (High-Level)      │
└────────┬──────────┘
         ↓
    ┌────┴────┐
    ↓         ↓
┌───────┐ ┌───────┐
│skills │ │skills │
│...    │ │...    │
└───┬───┘ └───┬───┘
    ↓         ↓
┌───────────────────┐
│ video-orchestrator│ ← Compose → Final Video
│ (High-Level)      │
└───────────────────┘
```

## Skill Selection Guide

| Documentation Pattern | Use This Skill |
|----------------------|----------------|
| CLI commands, `$` prefix | `terminal-commands` |
| System architecture diagrams | `data-flow` |
| Performance metrics, benchmarks | `chart-visualization` |
| UI descriptions, screenshots | `app-demo` |
| Layered/container architectures | `three-d-model` |
| Abstract concepts, design patterns | `mental-model` |
| Feature lists, API endpoints | `feature-highlight` |
| Always overlay narration | `subtitles` |

## Critical Implementation Notes

### Remotion Patterns (ALWAYS Follow)

```tsx
// ✅ CORRECT: All animation driven by useCurrentFrame()
const frame = useCurrentFrame();
const opacity = spring({ frame, fps, delay: 20, config: { damping: 100 } });

// ❌ WRONG: CSS transitions
<div style={{ transition: 'opacity 0.3s' }}>

// ✅ CORRECT: Interpolate for linear mappings
const scale = interpolate(frame, [0, 60], [0.5, 1]);

// ❌ WRONG: requestAnimationFrame or setTimeout
```

### File Structure

- **High-level skills** (`high-level/*/`): Orchestrators that manage workflows
- **Low-level skills** (`low-level/*/`): Animation components
- **Workflows** (`workflows/*.md`): Agent prompts for delegation
- **Demos** (`demos/`): Interactive HTML demonstrations

### Props Interface Pattern

Every skill must define:

```typescript
interface SkillNameProps {
  // Required props with clear types
  title: string;
  durationInFrames: number;
  
  // Array types for repeating elements
  items: Array<{
    id: string;
    label: string;
  }>;
}

// Props must come from documentation - never invent values
```

## Workflow Delegation Levels

### Level 1: Single Skill
Use a specific low-level skill directly for one animation.

### Level 2: Workflow
Use `workflows/analyze-docs.md` for documentation → manifest pipeline.

### Level 3: Orchestrator
Use high-level skills for multi-stage video generation.

### Level 4: Full Pipeline
Use `workflows/video-pipeline.md` for end-to-end automation.

## Quality Gates

Before committing changes:

1. ✅ All SKILL.md files have Trigger Conditions section
2. ✅ All skills have TypeScript interfaces for props
3. ✅ All code examples use `useCurrentFrame()` (no CSS transitions)
4. ✅ All Remotion patterns follow best practices
5. ✅ Workflows reference skill paths correctly
6. ✅ Demo showcase renders correctly

## Common Tasks

### Adding a New Low-Level Skill

1. Create `low-level/[skill-name]/SKILL.md`
2. Define Trigger Conditions
3. Define Required Props TypeScript interface
4. Add Remotion Implementation Pattern
5. Add Visual Standards section
6. Add Timing section
7. Add Accuracy Requirements section
8. Update root SKILL.md to include in architecture diagram
9. Add to COMMANDS.md

### Updating a Workflow

1. Edit `workflows/[workflow-name].md`
2. Update allowed-tools if permissions changed
3. Ensure skill paths are correct
4. Verify trigger conditions match skill capabilities

### Testing a Skill

```bash
# Preview the HTML demo
open demos/skill-showcase.html

# Verify TypeScript interfaces compile
npx tsc --noEmit --skipLibCheck
```

## Environment Variables

```bash
# Optional: Custom output directory
DOCVIDEO_OUTPUT=./output

# Optional: FPS override (default: 30)
DOCVIDEO_FPS=60
```

## Troubleshooting

### Scene manifests not validating
- Check that all required props are present
- Verify TypeScript interfaces match skill definitions
- Ensure skillType values are lowercase with hyphens

### Animations not playing in preview
- Verify `useCurrentFrame()` is used, not CSS transitions
- Check that `useVideoConfig()` provides fps
- Ensure spring/interpolate have proper frame ranges

### Transitions between scenes
- High-level orchestrators handle transitions automatically
- Override by specifying `transition` in scene manifest
- Available: `cut`, `fade`, `slide-left`, `wipe`

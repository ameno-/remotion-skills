# AGENTS.md

This document describes how to integrate docvideo-skills with various agent systems using pi-messenger for multi-agent coordination.

## Overview

docvideo-skills is a modular documentation video generation system with:
- **3 High-Level Orchestrators**: Entry points for complete video pipelines
- **7 Low-Level Skills**: Animation components for specific content types
- **3 Workflows**: Agent prompts for different delegation levels

## Pi Messenger Integration

### Joining the Mesh

Agents can join the docvideo-skills mesh to collaborate on video generation:

```javascript
// In your agent code
await pi_messenger({
  action: "join",
  message: "Joining docvideo-skills mesh"
});
```

### Coordinating Video Generation

Use the messenger to coordinate between different skills:

```javascript
// Start a video generation project
await pi_messenger({
  action: "send",
  to: "doc-analyzer",
  message: "Analyze documentation: https://docs.example.com/api-guide"
});

// Check progress
await pi_messenger({
  action: "feed",
  limit: 10
});
```

### Task Orchestration

For complex video pipelines, use Crew task management:

```javascript
// Create tasks for each pipeline stage
await pi_messenger({
  action: "task.create",
  title: "Analyze Documentation",
  content: "Parse documentation and generate scene manifest",
  dependsOn: []
}, {
  skillId: "doc-analyzer"
});

await pi_messenger({
  action: "task.create",
  title: "Route Scenes",
  content: "Map scenes to animation skills",
  dependsOn: ["task-1"]
}, {
  skillId: "scene-router"
});
```

## Reserved Files

When working on docvideo-skills, reserve relevant files:

```javascript
await pi_messenger({
  action: "reserve",
  paths: [
    "high-level/*/SKILL.md",
    "low-level/*/SKILL.md",
    "workflows/*.md"
  ],
  reason: "Analyzing skill definitions"
});
```

## Skill Discovery

List available skills in the docvideo-skills system:

```javascript
await pi_messenger({
  action: "work",
  autonomous: true
});
```

This will:
1. Discover all SKILL.md files in `high-level/` and `low-level/`
2. Parse trigger conditions and required props
3. Present available skills for the current task

## Multi-Agent Workflow Example

```javascript
// Agent 1: Documentation Analyst
const manifest = await pi_messenger({
  action: "task.start",
  id: "task-1"
});

// Agent 2: Scene Router
const enrichedManifest = await pi_messenger({
  action: "task.start",
  id: "task-2"
});

// Agent 3: Video Orchestrator
const composition = await pi_messenger({
  action: "task.start",
  id: "task-3"
});
```

## Status Updates

Set custom status during video generation:

```javascript
await pi_messenger({
  action: "set_status",
  message: "Rendering scene 3 of 8: Data Flow Diagram"
});
```

## Error Handling

If a task fails, reset and retry:

```javascript
await pi_messenger({
  action: "task.reset",
  id: "task-2",
  cascade: true  // Reset dependent tasks
});
```

## Best Practices

1. **Reserve files** before editing skill definitions
2. **Use descriptive task titles** for tracking
3. **Set status updates** for long-running renders
4. **Coordinate transitions** between high-level and low-level skills
5. **Document any new triggers** discovered in documentation

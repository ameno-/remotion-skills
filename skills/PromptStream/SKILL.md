# ⌨️ PromptStream

Realistic terminal animations. Characters type sequentially, output appears with realistic timing.

## 🎯 Interview

**1. Title**
What is this terminal session about?
> Example: "Claude Code Installation"

**2. Prompt**
Terminal prompt style?
> Example: ~/ai-assistant $

**3. Commands**
List each command with output:

| Field | Description |
|-------|-------------|
| input | Exact command |
| output | Lines of output (comma-separated) |
| error | true if error output |

> Example: npm install -g claude-code, added 142 packages, ✅ Done

**4. Theme**
- `dark` — Tokyo Night
- `dracula` — Dracula
- `monokai` — Monokai
- `github-dark` — GitHub Dark

**5. Duration**
Override seconds? (leave blank for auto)

---

## 📤 Output

```json
{
  "title": "Claude Code Installation",
  "prompt": "~/ai-assistant $",
  "theme": "dark",
  "commands": [
    { "input": "cd projects", "output": [] },
    { "input": "mkdir ai-assistant", "output": [] },
    { "input": "cd ai-assistant", "output": [] },
    { "input": "npm install -g @anthropic-ai/claude-code", "output": ["added 142 packages", "✅ Claude Code installed"] },
    { "input": "claude --version", "output": ["Claude Code v1.0.4"] }
  ],
  "typingSpeed": 2
}
```

Copy into your Remotion component.

---

## 🎨 Themes

```typescript
const THEMES = {
  dark: {
    bg: '#1a1b26',
    chrome: '#24283b',
    prompt: '#7aa2f7',
    input: '#c0caf5',
    output: '#9ece6a',
    error: '#f7768e',
  },
};
```

## ⏱️ Timing

- Typing: 2 frames/char
- Output delay: 15 frames
- Line stagger: 4 frames
- Between commands: 20 frames

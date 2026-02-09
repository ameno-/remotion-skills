# ⌨️ PromptStream

Realistic terminal animations. Characters type sequentially, commands execute, output appears with realistic timing.

---

## 🎯 Interview Prompts

Answer these to generate your terminal:

### 1. Title
What is this about?
> Example: "Claude Code Installation"

### 2. Prompt
Terminal prompt style?
> Example: ~/ai-assistant $
> Example: root@server:~ #

### 3. Commands
List each command with output:

| Field | Description |
|-------|-------------|
| `input` | Exact command |
| `output` | Lines of output (comma-separated) |
| `error` | true if error output |

> Example: npm install -g claude-code, added 142 packages in 3s, ✅ Claude Code installed

### 4. Theme
Color scheme?
- `dark` — Tokyo Night
- `dracula` — Dracula
- `monokai` — Monokai
- `github-dark` — GitHub Dark

### 5. Duration
Seconds (leave blank for auto)?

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
    { "input": "npm install -g @anthropic-ai/claude-code", "output": ["added 142 packages in 3s", "✅ Claude Code installed globally"] },
    { "input": "claude --version", "output": ["Claude Code v1.0.4"] },
    { "input": "claude", "output": ["👋 Hello! I'm Claude Code.", "How can I help you today?"] }
  ],
  "typingSpeed": 2,
  "durationInFrames": 300
}
```

---

## 🎨 Design Tokens

```typescript
const THEME = {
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

---

## ⏱️ Timing

- Typing: 2 frames/char
- Output delay: 15 frames
- Line stagger: 4 frames
- Between commands: 20 frames

---

## 🏃 Example

See: `examples/03-promptstream-terminal/`

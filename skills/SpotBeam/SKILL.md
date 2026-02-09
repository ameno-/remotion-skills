# 🔦 SpotBeam

Feature callouts. Cards spotlight with tags and code snippets.

## 🎯 Interview

**1. Layout**
- `cards` — one in focus
- `spotlight` — center highlight
- `timeline` — horizontal progression
- `grid` — all at once

**2. Features**
List each:

| Field | Description |
|-------|-------------|
| title | Feature name |
| description | Brief summary |
| icon | Optional emoji |
| tags | Status (New, Beta, etc.) |
| code | Optional code snippet |

> Example: Hot Reload, Edit code see changes, ⚡, New, npm run dev

**3. Duration**
Total seconds?

---

## 📤 Output

```json
{
  "features": [
    {
      "title": "Hot Reload",
      "description": "Edit code and see changes instantly",
      "icon": "⚡",
      "tags": ["New"],
      "codeSnippet": "npm run dev"
    },
    {
      "title": "Type Safety",
      "description": "Full TypeScript support",
      "icon": "🔒",
      "codeSnippet": "const fn = (x: string) => x"
    }
  ],
  "layout": "cards"
}
```

---

## 🎨 Tags

```typescript
const TAG_COLORS = {
  New: '#10b981',
  Beta: '#f59e0b',
  Popular: '#3b82f6',
  Breaking: '#ef4444',
};
```

## ⏱️ Timing

- Per feature: duration / count
- Code reveal: 15 frames after card
